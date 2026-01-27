import { useLocation } from "react-router-dom";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProductInfoBySKU } from "../../../../features/productSlice";
import { orderProduct } from "../../../../features/ordersSlice";
import SuccessNotification from "../../../../components/SuccessNotification";
import { setOrderPlacingToFalse } from "../../../../features/ordersSlice";
function OrderPlacing() {
    const location = useLocation()
    const {data} = location.state || {}
    const dispatch = useDispatch()
    const [ fullname, setFullname ] = useState("")
    const [ sku, setSku ] = useState("")
    const [ address, setAddress ] = useState("")
    const [ email, setEmail ] = useState(null)
    const [ quantity, setQuantity ] = useState("")
    const [ deliveryMethodId, setDeliveryMethodId ] = useState("1")
    const [ paymentMethodId, setPaymentMethodId ] = useState("1")
    const [ IDLoaded, setIDLoaded ] = useState(false)
    const productInfo = useSelector((state) => state.products.productInfoBySku)
    const orderPlacing = useSelector((state) => state.orders.orderPlacing)
    const handleSubmit = (e) => {
        e.preventDefault()
        dispatch(getProductInfoBySKU({sku})).then(() => setIDLoaded(true))
        if(IDLoaded) {
            const SUM = quantity * productInfo.price;
            dispatch(orderProduct({address: address, product_id: productInfo.product_id, username: fullname, phone: data[0].phone, email: email, price: productInfo.price, quantity: quantity, delivery_method_id: deliveryMethodId, payment_method_id:paymentMethodId, sum: SUM, payment: "unpaid"}))
            setFullname("")
            setSku("")
            setEmail("")
            setAddress("")
            setDeliveryMethodId("1")
            setPaymentMethodId("1")
        }
    }
    return (
        <>
        <h1 className="h1">Оформление заказа</h1>
        <h5>Информация о покупателе</h5>
        <ul className="customer-info-ul">
            <li>Имя: {data[0].username}</li>
            <li>Номер телефона: {data[0].phone}</li>
        </ul>
        <form className="order-placing-form my-4" onSubmit={handleSubmit}>
            <div className="form-group">
                <input type="text" id="full-customer-name" className="form-control" value={fullname} onChange={(e) => setFullname(e.target.value)} placeholder="ФАМИЛИЯ, ИМЯ, ОТЧЕСТВО"/>
            </div>
            <div className="form-group">
                <input type="text" id="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="EMAIL" />
            </div>
            <div className="form-group">
                <input type="text" id="sku" className="form-control" value={sku} onChange={(e) => setSku(e.target.value)} placeholder="АРТИКУЛ ТОВАРА" />
            </div>
            <div className="form-group">
                <input type="number" className="form-control" value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder="КОЛИЧЕСТВО" />
            </div>
            <div className="form-group">
                <label htmlFor="delivery-method-select" className="form-label"></label>
                <select id="delivery-method-select" className="form-select" value={deliveryMethodId} onChange={(e) => setDeliveryMethodId(e.target.value)}>
                    <option value="1">Самовывоз</option>
                    <option value="2">Доставка до подьезда дома</option>
                </select>
            </div>
            <div className="form-group">
                <input type="text" id="address" className="form-control" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="АДРЕС"/>
            </div>
            <div className="form-group">
                <select id="payment-method-select" className="form-select" value={paymentMethodId} onChange={(e) => setPaymentMethodId(e.target.value)}>
                    <option value="1">оплата по счету</option>
                    <option value="2">оплата наличными</option>
                </select>
            </div>
            <button className="btn order-placing-btn">Оформить заказ</button>
        </form>
        {
            orderPlacing && (
                <SuccessNotification message="Заказ оформлен успешно" state={setOrderPlacingToFalse}  />
            )
        }
        </>
    )
}
export default OrderPlacing;