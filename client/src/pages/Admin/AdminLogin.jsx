import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginAdmin } from "../../features/authSlice"
import { useNavigate } from "react-router-dom"
function AdminLogin() {
    const [ login, setLogin ] = useState("");
    const [password, setPassword ] = useState("")
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginAdmin({login, password}))
    }
    const isAdmin = useSelector((state) => state.auth.isAdmin)
    useEffect(() => {
        if(isAdmin) {
            navigate("/admin")
        }
    }, [isAdmin])
    return (
        <div className="overlay-background">
        <div className="admin-form-wrapper">
            <h2>Admin Panel</h2>
            <form onSubmit={handleSubmit} className="admin-login-form"> 
                <div className="form-group">
                    <label htmlFor="login" className="form-label">Login:</label>
                    <input type="text" id="login" className="form-control" value={login} onChange={(e) => setLogin(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="password" className="form-label">Password:</label>
                    <input type="text" id="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <button type="submit" className="btn admin-login-btn">Log In</button>
            </form>
        </div>
        </div>
    )
}
export default AdminLogin;