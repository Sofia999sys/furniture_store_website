import Sidebar from "./components/Sidebar"
import { Outlet } from "react-router-dom"
import { useEffect } from "react";
import { useDispatch} from "react-redux";
import { loadCategories, loadProducts } from "../../../features/productSlice";
function AdminPanel() {
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(loadCategories())
    }, [])
    useEffect(() => {
        dispatch(loadProducts())
    },[])
    return (
        <div className="d-flex">
        <Sidebar />
        <div className="admin_panel_content">
            <Outlet />
        </div>
        </div>
        
    )
}

export default AdminPanel;