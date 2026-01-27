import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState, useEffect } from "react";
import { getCustomerInfo } from "../../../../features/customersSlice";
import { getDeliveryMethodName, saveNewOrderStatus, getDeliveryInformation, getPaymentMethodName, markAsPaid } from "../../../../features/ordersSlice";
import { updateDeliveryPrice } from "../../../../features/ordersSlice";
import { updateDeliveryTime } from "../../../../features/ordersSlice";
import Notification from "../../../../components/Notification";
function OrderDetails() {
    const location = useLocation()
     const {data} = location.state || {}
    console.log(data)
    const [ showStatusesSelect, setshowStatusesSelect ] = useState(false)
    const [ showDeliveryCostInput, setShowDeliveryCostInput ] = useState(false)
    const [ showDeliveryTimeInput, setShowDeliveryTimeInput ] = useState(false)
    const [ updatedPrice, setUpdatedPrice ] = useState(false)
    const [ updatedDeliveryTime, setUpdatedDeliveryTime ] = useState(false)
    const [ status, setStatus ] = useState(data[0].status)
    const [savedStatus, setSavedStatus ] = useState(data[0].status)
    const [ deliveryCost, setDeliveryCost] = useState("")
    const [ deliveryTime, setDeliveryTime ] = useState(null)
    const [ paymentStatus, setPaymentStatus ] = useState(data[0].payment)
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(getCustomerInfo(data[0].customerId))
    }, [])
    useEffect(() => {
        dispatch(getDeliveryMethodName(data[0].deliveryMethod))
    }, [])
    useEffect(() => {
        dispatch(getPaymentMethodName(data[0].paymentMethod))
    }, [])
    useEffect(() => {
        dispatch(getDeliveryInformation(data[0].orderId))
    }, [updatedPrice, updatedDeliveryTime])
    const deliveryMethodName = useSelector((state) => state.orders.deliveryMethodName)
    const paymentMethodName = useSelector((state) => state.orders.paymentMethodName)
    const deliveryInformation = useSelector((state) => state.orders.deliveryInformation)
    console.log(deliveryInformation)
    const customerInfo = useSelector((state) => state.customers.customerInfo)
    console.log(customerInfo)
    const handleSaveOrderStatus = () => {
        const orderId = data[0].orderId
        dispatch(saveNewOrderStatus({orderId, status}))
        setSavedStatus(status)
        setshowStatusesSelect(false)
    }
    const handleChangeDeliveryCost = () => {
        setUpdatedPrice(false)
        const orderId = data[0].orderId;
        dispatch(updateDeliveryPrice({orderId, deliveryCost})).then(() => setUpdatedPrice(true))
        setShowDeliveryCostInput(false)
    }
    
    const handleChangeDeliveryTime = () => {
        const orderId = data[0].orderId;
        setUpdatedDeliveryTime(false)
        dispatch(updateDeliveryTime({orderId, deliveryTime})).then(() => setUpdatedDeliveryTime(true))
        setShowDeliveryTimeInput(false)
    }
    const handleMarkAsPaid = () => {
        const orderId = data[0].orderId
        dispatch(markAsPaid(orderId))
        setPaymentStatus("оплачено")
    }
    const deliveryPrice = deliveryInformation.delivery_price == null ? "не указана" : deliveryInformation.delivery_price;
    console.log(deliveryInformation)
    const deliveryDate = deliveryInformation.delivery_date == null ? "не назначено" : deliveryInformation.delivery_date;
    return (
        <>
        <h1 className="h1">Управление заказом</h1>
        <h5 className="my-3">Информация о клиенте</h5>
        <ul className="order-info-ul">
            <li><span>Имя:</span> {customerInfo.username}</li>
            <li><span>Номер телефона для связи:</span> {customerInfo.phone}</li>
            <li><span>Почта:</span> {customerInfo.email}</li>
        </ul>
        <h5 className="my-3">Информация о заказе</h5>
        <ul className="order-info-ul">
            <li><span>ID товара:</span> {data[0].orderId}</li>
            <li><span>Дата заказа:</span> {data[0].date}</li>
            <li><span>Цена:</span> {parseFloat(data[0].price)} Р</li>
            <li><span>Кол-во:</span> {data[0].quantity}</li>
            <li><span>Общая стоимость:</span> {parseFloat(data[0].sum)} Р</li>
            <li className="d-flex align-items-center gap-3">Статус: {savedStatus} <button className="btn change-status-btn" onClick={() => setshowStatusesSelect(true)}>Поменять статус заказа</button></li>
            {
                showStatusesSelect && (
                    <>
                    <div className="d-flex gap-3 my-3">
                        <select id="statuses-select" className="form-select w-50" value={status} onChange={(e) => setStatus(e.target.value)}>
                            <option value="in progress">in progress</option>
                            <option value="pending">pending</option>
                            <option value="delivered">delivered</option>
                            <option value="completed">completed</option>
                            <option value="cancelled">cancelled</option>
                        </select>
                        <button className="btn save-status-btn" onClick={handleSaveOrderStatus}>Сохранить статус</button>
                    </div>
                    </>
                )
            }
        </ul>
        <h5 className="my-3">Информация о доставке</h5>
        <ul className="order-info-ul">
            {
                data[0].deliveryMethod && (
                    <>
                    <li><span>Способ доставки:</span> {deliveryMethodName}</li>
                    <li className="d-flex gap-3 align-items-center"><span>Стоимость:</span> {deliveryMethodName === "самовывоз" ? "0Р": <><div>{deliveryPrice}Р</div><button className="btn change-delivery-cost-btn mx-3 my-3" onClick={() => setShowDeliveryCostInput(true)}>Изменить стоимость</button></>}</li>
                    {
                        showDeliveryCostInput && status != "completed" && (
                            <li className="d-flex gap-3 mb-3">
                                <input type="number" placeholder="стоимость доставки" className="form-control w-25" value={deliveryCost} onChange={(e) => setDeliveryCost(e.target.value)} />
                                <button type="button" className="btn save-delivery-cost-btn" onClick={handleChangeDeliveryCost}>Сохранить</button>
                            </li>
                        )
                    }
                    {
                        showDeliveryCostInput && status == "completed" && (
                            <Notification message="Заказ завершен, невозможно назначить цену" setShowInput={setShowDeliveryCostInput} />
                        )
                    }
                    {
                        data[0].deliveryMethod  == "2" && (
                            <li><span>Время доставки:</span> {deliveryDate}<button className="btn change-delivery-time-btn mx-3" onClick={() => setShowDeliveryTimeInput(true)}>Назначить время доставки</button></li>
                        )
                    }
                    {
                        showDeliveryTimeInput && status != "completed" && (
                             <li className="d-flex gap-3 my-3">
                                <input type="date" placeholder="время доставки" className="form-control w-25" value={deliveryTime} onChange={(e) => setDeliveryTime(e.target.value)} />
                                <button type="button" className="btn save-delivery-time-btn" onClick={handleChangeDeliveryTime}>Сохранить</button>
                            </li>
                        )
                    }
                    {
                        showDeliveryTimeInput && status == "completed" && (
                            <Notification message="Заказ завершен, невозможно назначить время доставки" setShowInput={setShowDeliveryTimeInput} />
                        )
                    }

                    </>
                )
            }
        </ul>
        <h5 className="my-3s">Информация об оплате</h5>
        <ul className="order-info-ul">
            <li><span>Способ оплаты заказа:</span> {paymentMethodName}</li>
            <li className="d-flex"><span>Статус оплаты:</span> {paymentStatus == "unpaid" ? <><div>заказ не оплачен</div><button className="btn mark-as-paid-btn" onClick={handleMarkAsPaid}>Пометить оплаченным</button></>: "оплачено"}</li>
        </ul>
        </>
    )
}
export default OrderDetails;