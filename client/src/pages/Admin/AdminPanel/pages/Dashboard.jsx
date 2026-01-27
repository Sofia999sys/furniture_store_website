import StatisticsCard from "../components/StatistictsCard"
import { XAxis, YAxis, AreaChart, Area, Legend, ResponsiveContainer} from "recharts"
import { useDispatch, useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { getApplicationsStatistics } from "../../../../features/applicationsSlice";
import { getOrdersStatistics } from "../../../../features/ordersSlice";
import { getOrdersStatisticsForLastWeek } from "../../../../features/ordersSlice";
import { getSalesStatisticsForLastWeek } from "../../../../features/ordersSlice";
import { getSalesFullStatistics } from "../../../../features/ordersSlice";
import { getBestSellingProducts } from "../../../../features/ordersSlice";
function Dashboard() {
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(getApplicationsStatistics())
    }, [])
    useEffect(() => {
        dispatch(getOrdersStatistics())
    }, [])
    useEffect(() => {
        dispatch(getSalesFullStatistics())
    }, [])
    useEffect(() => {
        dispatch(getOrdersStatisticsForLastWeek())
    }, [])
    useEffect(() => {
        dispatch(getBestSellingProducts())
    }, [])
    const [ activeBtn, setActiveBtn ] = useState('orders-btn')
    const totalApplications = useSelector((state) => state.applications.totalApplications)
    const totalOrders = useSelector((state) => state.orders.totalOrders)
    console.log(totalOrders)
    const totalSales = useSelector((state) => state.orders.totalSales)
    const ordersPerLastWeek = useSelector((state) => state.orders.ordersPerLastWeek)
    console.log(ordersPerLastWeek)
    console.log(totalSales)
    console.log(totalApplications)
    const showOrdersStatistics = () => {
        setActiveBtn("orders-btn")

    }
    const showSalesStatistics = () => {
        setActiveBtn("sales-btn")
        dispatch(getSalesStatisticsForLastWeek())
    }
    const salesPerLastWeek = useSelector((state) => state.orders.salesPerLastWeek)
    const bestSellingProducts = useSelector((state) => state.orders.bestSellingProducts)
    console.log(bestSellingProducts)
    console.log(salesPerLastWeek)
    return (
        <>
        <h1 className="h1">Dashboard</h1>
        <div className="grid-row-3">
            {
                totalApplications && (
                    <StatisticsCard title="Заявки" amount={totalApplications.total_applications} unit="заявок" />
                )
            }
            {
                totalOrders && (
                      <StatisticsCard title="Заказы" amount={totalOrders.total_orders} unit="заказов"/>     
                )
            }
            {
                totalSales && (
                     <StatisticsCard title="Продажи" amount={parseFloat(totalSales.total_sales)} unit="Р" />
                )
            }
        </div>
        <h3 className="my-4">Отчет за неделю</h3>
        <div className="d-flex my-4 gap-3 charts-btns">
            <button className={activeBtn === "orders-btn" ? "btn orders-btn active": "btn orders-btn"} onClick={showOrdersStatistics}>Заказы</button>
            <button className={activeBtn === "sales-btn" ? "btn sales-btn active" : "btn sales-btn"} onClick={showSalesStatistics}>Продажи</button>
        </div>
        <div className="w-100">     
            <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={activeBtn == "orders-btn" && ordersPerLastWeek || activeBtn == "sales-btn" && salesPerLastWeek} margin={{ top: 5, right: 30, left: 20, bootom: 5}}>
    
                <defs>
                    <linearGradient id="color" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#A9845C" stopOpacity={0.8} />
                        <stop offset="95%" stopColor="#A9845C" stopOpacity={0} />
                    </linearGradient>
                </defs>
                <XAxis dataKey={activeBtn == "orders-btn" && "order_day" || activeBtn == "sales-btn" && "day"} />
                <YAxis />
                <Area type="monotone" dataKey={activeBtn == "orders-btn" && "order_count" || activeBtn == "sales-btn" && "total_sales"} stroke="#A9845C" fillOpacity={1} fill="url(#color)" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
        <h3 className="mt-5 mb-3">
            Самые продаваемые продукты
        </h3>
        <table className="table best-selling-products-table mt-4">
            <thead>
                <tr>
                    <th>ТОВАР</th>
                    <th className="text-center">КОЛИЧЕСТВО ЗАКАЗОВ</th>
                    <th>ЦЕНА</th>
                </tr>
            </thead>
            <tbody>
                {
                    bestSellingProducts.map((product) => (
                        <tr>
                            <td className="d-flex gap-3 align-items-center">
                                <div className="product-icon">
                                    <img src={`http://localhost:3000/uploads/${product.imagename}`} />
                                </div>
                                <div>{product.name}</div>
                            </td>
                            <td>
                                <div className="text-center">{product.order_count}</div></td>
                            <td>{product.price}</td>
                        </tr>
                    ))
                }
            </tbody>
        </table>
        </>
    )
}
export default Dashboard;