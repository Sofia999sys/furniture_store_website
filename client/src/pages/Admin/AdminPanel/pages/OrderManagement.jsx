import StatisticsCard from "../components/StatistictsCard";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTotalOrdersStatisticsForLastWeek, orderProduct} from "../../../../features/ordersSlice";
import { getOrdersStatistics } from "../../../../features/ordersSlice";
import { getCompletedOrdersCountPerLastWeek } from "../../../../features/ordersSlice";
import { getFullOrdersInfo } from "../../../../features/ordersSlice";
import { useNavigate } from "react-router-dom";
function OrderManagement() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const [ loaded, setLoaded ] = useState(false)
    useEffect(() => {
        dispatch(getOrdersStatistics())
    }, [])
    useEffect(() => {
        dispatch(getTotalOrdersStatisticsForLastWeek())
    }, [])
    useEffect(() => {
        dispatch(getCompletedOrdersCountPerLastWeek())
    }, [])
    useEffect(() => {
        dispatch(getFullOrdersInfo())
    }, [])
    const totalOrders = useSelector((state) => state.orders.totalOrders)
    console.log(totalOrders)
    const totalOrdersPerLastWeek = useSelector((state) => state.orders.totalOrdersPerLastWeek)
    console.log(totalOrdersPerLastWeek)
    const completedOrdersCount = useSelector((state) => state.orders.completedOrdersCount)
    const fullOrdersInfo = useSelector((state) => state.orders.fullOrdersInfo)
    console.log(fullOrdersInfo)
    return (
        <>
        <h1 className="h1">Управление заказами</h1>
        <h3 className="my-3">Список заказов</h3>
        <div className="grid-row-4">
            <StatisticsCard title="Все заказы" amount={totalOrders.total_orders} unit="за все время" />
            <StatisticsCard title="Новые заказы" amount={totalOrdersPerLastWeek.total_orders_for_last_week} unit="за последние 7 дней" />
            <StatisticsCard title="Завершенные заказы" amount={completedOrdersCount.completed_orders_for_last_week} unit="за последние 7 дней" />
        </div>
        <table className="table orders-info-table">
            <thead>
                <tr>
                    <th>ID заказа</th>
                    <th>Товар</th>
                    <th>Дата</th>
                    <th>Цена</th>
                    <th>Кол-во</th>
                    <th>Сумма</th>
                    <th>Оплата</th>
                    <th>Статус</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {
                    fullOrdersInfo && (
                        fullOrdersInfo.map((record) => (
                            <tr>
                                <td>{record.order_id}</td>
                                <td>{record.name}</td>
                                <td>{record.order_date}</td>
                                <td>{parseFloat(record.price)}</td>
                                <td>{record.quantity}</td>
                                <td>{parseFloat(record.sum)}</td>
                                <td>{record.payment  == "paid" ? "оплачено" : "не оплачено"}</td>
                                <td>{record.status}</td>
                                <td><button className="btn order-details-btn" onClick={() => {navigate("/admin/order/details", {state: { data: [{ customerId: record.customer_id, orderId: record.order_id, productName: record.name, date: record.order_date, price: record.price, quantity: record.quantity, sum: record.sum, payment: record.payment, status: record.status, username: record.username, productId: record.product_id, deliveryMethod: record.delivery_method_id, paymentMethod: record.payment_method_id}]}})}}>Детали заказа</button></td>
                            </tr>
                        ))
                    )
                }
            </tbody>
        </table>
        </>
    )
}
export default OrderManagement;