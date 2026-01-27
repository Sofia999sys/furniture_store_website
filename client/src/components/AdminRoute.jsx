import { Navigate } from "react-router-dom"
import { useSelector } from "react-redux";
function AdminRoute({children}) {
    const isAdmin = useSelector((state) => state.auth.isAdmin);
    console.log(isAdmin)
    if(isAdmin) {
        return children;
    } else {
        return <Navigate to={"/admin/login"} replace />
    }
}

export default AdminRoute;