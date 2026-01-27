import { useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { orderProduct } from "../../features/ordersSlice";
import PaymentForm from "../../components/PaymentForm";
import { openPaymentForm } from "../../features/uiSlice";
import ConfirmPaymentNotification from "../../components/ConfirmPaymentNotification";
function Order() {
    const location = useLocation()
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { orderData } = location.state || {}
    const isOpenOrderModal = useSelector((state) => state.ui.isOpenOrderModal)
    const isOpenPaymentForm = useSelector((state) => state.ui.isOpenPaymentForm)
    useEffect(() => {
        if(!isOpenOrderModal) {
            document.body.classList.remove('no-scroll')
        }
    })
    const [ orderSuccess, setOrderSuccess ] = useState(false)
    const [ username , setUsername ] = useState("")
    const [ phone, setPhone ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ deliveryMethod, setDeliveryMethod ] = useState("1")
    const [ paymentMethod, setPaymentMethod ] = useState("1")
    const [ address, setAddress ] = useState(null)
    const [ validUsername, setValidUsername ] = useState(true)
    const [ validPhone, setValidPhone ] = useState(true)
    const [ validAddress, setValidAddress ] = useState(true)
    const sum = orderData.price * orderData.quantity;
    console.log(sum)
    const handleSubmit = (e) => {
        e.preventDefault()
        setValidUsername(true)
        setValidPhone(true)
        if(username == "") {
            setValidUsername(false)
        }
        if(phone == "") {
            setValidPhone(false)
        }
        if(username != "" && phone != "" && paymentMethod === "1" || paymentMethod === "2") {
            dispatch(orderProduct({address: address, product_id: orderData.productId, username: username, phone: phone, email: email, price: orderData.price, quantity: orderData.quantity, delivery_method_id: deliveryMethod, payment_method_id:paymentMethod, sum: sum, payment: "unpaid"})).then(() => setOrderSuccess(true))
        } else if(username != "" && phone != "" && paymentMethod === "3") {
            console.log(`Chosen method: 3`)
            dispatch(openPaymentForm())
        }
    }
    useEffect(() => {
        if(orderSuccess) {
            const data = {productName: orderData.title, price: orderData.price, quantity: orderData.quantity, sum: sum, deliveryMethod: deliveryMethod, paymentMethod: paymentMethod}
            navigate("/order/success", {state: {data}})
        }
    })
    const isOpenConfirmPaymentModal = useSelector((state) => state.ui.isOpenConfirmPaymentModal)
    const orderPlacing = useSelector((state) => state.orders.orderPlacing)
    console.log(orderPlacing)
    console.log(isOpenConfirmPaymentModal)
    return (
        <>
        <h1 className="my-4">Оформление заказа</h1>
        <div className="order-product-overview">
            <div className="product-preview-block">
                <div className="order-product-img">
                    <img src={`http://localhost:3000/uploads/${orderData.imagename}`} />
                </div>
                <div className="title">{orderData.title}</div>
            </div>
            <div className="quantity-block">
                <h5>Кол-во</h5>
                <div className="quantity">{orderData.quantity}</div>
            </div>
            <div className="price-block">
                <h5>Цена</h5>
                <div className="price">{orderData.price.replace(/(\.?0+)$/, "")}Р</div>
            </div>
            <div className="sum-block">
                <h5>Сумма</h5>
                <div className="sum">{orderData.price * orderData.quantity}Р</div>
            </div>
        </div>
        <div className="total">
            <h3>Итого:</h3>
            <div className="sum">{orderData.price * orderData.quantity}Р</div>
        </div>
        <form className="order-form my-4" onSubmit={handleSubmit}>
            <h2 className="my-3">О себе</h2>
            <div className="d-flex flex-column">
                <div className="form-group">
                    <label htmlFor="name" className="form-label">Имя:</label>
                    <input type="text" id="name" className={validUsername ? "form-control" : "form-control input-err"} placeholder="Фамилия, Имя, Отчество" value={username} onChange={(e) => setUsername(e.target.value)}/>
                </div>
                <div className="d-flex">
                    <div className="w-10"></div>
                    <div className={validUsername? "d-none": "error-message"}>Поле должно быть заполнено</div>
                </div>
            </div>
            <div className="form-group">
                <label htmlFor="email" className="form-label">E-mail:</label>
                <input type="text"id="email" className="form-control" placeholder="Адрес электронной почты" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="d-flex flex-column">
                <div className="form-group">
                    <label htmlFor="phone" className="form-label">Телефон:</label>
                    <input type="text" id="phone" className={validPhone? "form-control" : "form-control input-err"} placeholder="Номер телефона" value={phone} onChange={(e) => setPhone(e.target.value)} />
                </div>
                <div className="d-flex">
                    <div className="w-10"></div>
                    <div className={validPhone? "d-none": "error-message"}>Поле должно быть заполнено</div>
                </div>
            </div>
            <h2 className="my-3">Доставка</h2>
            <div className="form-group">
                <label htmlFor="deliver-select" className="form-label">Способ доставки:</label>
                <select id="delivery-select" className="form-select" value={deliveryMethod} onChange={(e) => setDeliveryMethod(e.target.value)}>
                    <option value="1">Самовывоз</option>
                    <option value="2">Доставка до подьезда дома</option>
                    <option value="3">Доставка по РФ</option>
                </select>
            </div>
            {
                deliveryMethod === "2" && (
                    <>
                    <div className="form-group">
                        <div className="w-10"></div>
                        <div>Дату и время доставки по городу согласовать с Менеджером. Выгрузка из машины и подьем оплачивается отдельно</div>
                    </div>
                    <div className="form-group">
                        <label htmlFor="address" className="form-label">Адрес доставки:</label>
                        <input type="text" id="address" className={validAddress ? "form-control" : "form-control input-err"} placeholder="Населенный пункт, улица, дом" value={address} onChange={(e)=> setAddress(e.target.value)} />
                    </div>
                    </>
                )
            }
            <h2 className="my-3">Способ оплаты</h2>
            <div className="form-group">
                <label htmlFor="payment-select" className="form-label">Способ оплаты:</label>
                <select id="payment-select" className="form-select" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                    <option value="1">Оплата по счету</option>
                    <option value="2">Наличными курьеру или в магазине</option>
                    <option value="3">По карте</option>
                </select>
            </div>
            <div className="d-flex justify-content-end">
                <button className="btn finish-order-btn">Оформить заказ</button>
            </div>
        </form>
        {
            isOpenPaymentForm && (
                <PaymentForm address={address} username={username} productId={orderData.productId} phone={phone} email={email} deliveryMethodId={deliveryMethod} paymentMethodId={paymentMethod} title={orderData.title} price={orderData.price} quantity={orderData.quantity} sum={sum} />
            )
        }
        {
            isOpenConfirmPaymentModal && orderPlacing && (
                <ConfirmPaymentNotification />
            )
        }
        </>
    )
}

export default Order;