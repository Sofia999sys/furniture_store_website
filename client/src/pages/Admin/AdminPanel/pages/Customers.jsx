import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux";
import { getCustomersStatistics } from "../../../../features/customersSlice";
import { getNewCustomers } from "../../../../features/customersSlice";
import StatisticsCard from "../components/StatistictsCard";
function Customers() {
    const [loaded, setLoaded] = useState(false)
    const [ currentPage, setCurrentPage ] = useState(1)
    const [ totalPages, setTotalPages ] = useState(1)
    const limit = 15;
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(getCustomersStatistics({currentPage, limit})).then(() => setLoaded(true))
        setTotalPages(customers.totalPages)
    }, [currentPage])
    useEffect(() => {
        dispatch(getNewCustomers())
    }, [])
    const customers = useSelector((state) => state.customers.customers)
    console.log(customers)
    const customersArray = customers.rows;
    const newCustomers = useSelector((state) => state.customers.newCustomers)
    const totalCustomers = customers.totalCustomers;
    console.log(newCustomers)
    const newCustomersCount = newCustomers.new_customers
    return (
        <>
        <h1 className="h1">Покупатели</h1>
        <div className="grid-row-3 my-4">
            <StatisticsCard title="Покупатели" amount={totalCustomers} unit="за все время"  />
            <StatisticsCard title="Новые покупатели" amount={newCustomersCount} unit="за последние 7 дней" />
        </div>
        <table className="table customers-table">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Имя</th>
                    <th>Номер телефона</th>
                    <th>Общее число заказов</th>
                    <th>Обща сумма покупок</th>
                </tr>
            </thead>
            <tbody>
                {
                    customers && loaded && (
                        customersArray.map((customer) => (
                            <tr>
                                <td>{customer.customer_id}</td>
                                <td>{customer.username}</td>
                                <td>{customer.phone}</td>
                                <td>{customer.orders_count}</td>
                                <td>{customer.total_purchases_sum}</td>
                            </tr>
                        ))
                    )
                }
            </tbody>
        </table>
        <div className="d-flex justify-content-between">
            <button className="btn previous-btn"onClick={() => setCurrentPage(prev => prev > 1 ? prev-1: prev)} disabled={currentPage == 1}>Предыдущие</button>
            <button className="btn next-btn" onClick={() => setCurrentPage(prev => prev < totalPages ? prev + 1 : prev)} disabled={currentPage === totalPages} >Следующие</button>
        </div>
        </>
    )
}
export default Customers;