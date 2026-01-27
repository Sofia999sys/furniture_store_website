import { useSelector, useDispatch } from "react-redux"
import { useEffect } from "react"
import { loadApplicationsList } from "../../../../features/applicationsSlice";
import { closeApplication } from "../../../../features/applicationsSlice";
import { useNavigate } from "react-router-dom";
function ApplicationsManagement() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    useEffect(() => {
        dispatch(loadApplicationsList())
    }, [])
    const applications = useSelector((state) => state.applications.applications)
    console.log(applications)
    const handleClose = (id) => {
        dispatch(closeApplication(id))
    }
    return (
        <>
        <h1 className="h1">Заявки</h1>
        <h3>Список заявок</h3>
        <div className="table-wrapper">
            <table className="table applications-table table-striped">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Имя</th>
                        <th>Номер телефона</th>
                        <th>Время заявки</th>
                        <th className="text-end">Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        applications && (
                            applications.map((application) => (
                                <tr>
                                    <td>{application.application_id}</td>
                                    <td>{application.username}</td>
                                    <td>{application.phone}</td>
                                    <td>{application.date}</td>
                                    <td className="d-flex justify-content-end align-items-center gap-1">
                                        {
                                            application.status == 'new' && (
                                                <button className="btn mark-as-closed-btn" onClick={() => handleClose(application.application_id)}>Пометить завершенной</button>
                                            )
                                        }
                                        {
                                            application.status == "closed" && (
                                                <div className="closed">Отвечено</div>
                                            )
                                        }
                                        <button className="btn order-btn" onClick={() => {navigate("/admin/order/placing", { state: {data : [{username: application.username, phone: application.phone, email: application.email}]}})}}>Оформить заказ</button>
                                    </td>
                                </tr>
                            ))
                        )
                    }
                </tbody>
            </table>
        </div>
        </>
    )
}
export default ApplicationsManagement;