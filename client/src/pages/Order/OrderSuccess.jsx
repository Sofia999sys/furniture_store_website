import { useLocation } from "react-router-dom";
import { getDeliveryMethodName } from "../../features/ordersSlice";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getPaymentMethodName } from "../../features/ordersSlice";
function OrderSuccess() {
    const location = useLocation()
    const dispatch = useDispatch()
    const {data} = location.state || {}
    
    useEffect(() => {
        dispatch(getDeliveryMethodName(data.deliveryMethod))
    }, [])
     useEffect(() => {
        dispatch(getPaymentMethodName(data.paymentMethod))
    }, [])
    const deliveryMethodName = useSelector((state) => state.orders.deliveryMethodName)
    const paymentMethodName = useSelector((state) => state.orders.paymentMethodName)
    return (
        <>
        <h1>Оформление заказа</h1>
        <h4>Спасибо за покупку, номер вашего заказа № </h4>
        <p>В ближайшее время наш менеджер свяжется с Вами и договорится об удобном для Вас месте и времени доставки</p>
        <table className="table order-table">
            <thead className="table-dark">
                <tr>
                    <th className="w-60">Товар</th>
                    <th>Цена</th>
                    <th>Кол-во</th>
                    <th>Сумма</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>{data.productName}</td>
                    <td>{data.price}</td>
                    <td>{data.quantity}</td>
                    <td>{data.sum}</td>
                </tr>
                <tr>
                    <td></td>
                    <td></td>              
                    <td>{deliveryMethodName}</td>                   
                    {
                        data.deliveryMethod === "1" && (
                            <td>0 Р</td>
                        )
                    }
                    {
                        data.deliveryMethod === "2" && (
                            <td>?</td>
                        )
                    }
                </tr>
                <tr>
                    <td></td>
                    <td className="d-flex justify-content-end">Способ оплаты:</td>
                    <td>{paymentMethodName}</td>
                    <td></td>
                </tr>
            </tbody>
        </table>
        </>
    )
}

export default OrderSuccess;