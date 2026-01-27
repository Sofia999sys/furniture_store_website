import { NavLink } from "react-router-dom"
import { useSelector } from "react-redux"
import { useState } from "react"
function Header() {
    const isAdmin = useSelector((state) => state.auth.isAdmin)
    const [ isVisibleSidebar, setIsVisibleSidebar] = useState(false)
    const handleOpenSidebar = () => {
        setIsVisibleSidebar(true)
    }
    const handleCloseSidebar = () => {
        setIsVisibleSidebar(false)
    }
    if(!isAdmin) {
        return (
        <header>
            <div className="container d-flex align-items-center py-4 justify-content-between">
                <div className="header-main-menu">
                    <div className="logo">
                        <img src="/images/Vector (24).png" />
                    </div>
                    <nav className="d-flex w-75 justify-content-around">
                        <div className="nav-item">
                            <NavLink className="nav-link" to="/"></NavLink>
                        </div>
                        <div className="nav-item">
                            <NavLink className="nav-link" to="/delivery">Доставка</NavLink>
                        </div>
                        <div className="nav-item">
                            <NavLink className="nav-link" to="/articles">Статьи</NavLink>
                        </div>
                        <div className="nav-item">
                            <NavLink className="nav-link" to="/about">О нас</NavLink>
                        </div>
                        <div className="nav-item">
                            <NavLink className="nav-link" to="/contacts">Контакты</NavLink>
                        </div>
                    </nav>
                </div>
                <div className="header-contact-info w-50 justify-content-between">
                    <div className="w-75 d-flex justify-content-around align-items-center">
                        <div className="nav-item color-gold">
                            <div>support@sofiadoors.com</div>
                        </div>
                        <div className="nav-item color-gold">
                            <div>8(800) 550-81-79</div>
                        </div>
                    </div>
                    <div>
                        <div className="nav-item">
                            <button className="btn btn-catalog"><NavLink to="/catalog" className="nav-link">Каталог</NavLink></button>
                        </div>
                    </div>
                </div>
                <div className="burger-menu" onClick={handleOpenSidebar}>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                <div className={isVisibleSidebar ? "burger-sidebar d-flex" : "burger-sidebar d-none"}>
                    <div className="d-flex justify-content-end">
                        <button className="btn close-burger-sidebar" onClick={handleCloseSidebar}>X</button>
                    </div>
                    <div className="burger-sidebar-links">
                        <nav className="d-flex flex-column mb-2">
                            <div className="nav-item">
                                <NavLink className="nav-link" to="/"></NavLink>
                            </div>
                            <div className="nav-item">
                                <NavLink className="nav-link" to="/delivery">Доставка</NavLink>
                            </div>
                            <div className="nav-item">
                                <NavLink className="nav-link" to="/articles">Статьи</NavLink>
                            </div>
                            <div className="nav-item">
                                <NavLink className="nav-link" to="/about">О нас</NavLink>
                            </div>
                            <div className="nav-item">
                                <NavLink className="nav-link" to="/contacts">Контакты</NavLink>
                            </div>
                        </nav>
                        <div className="d-flex flex-column gap-1">
                            <div className="nav-item color-gold">
                                <div>support@sofiadoors.com</div>
                            </div>
                            <div className="nav-item color-gold">
                                <div>8(800) 550-81-79</div>
                            </div>
                            <div className="nav-item">
                                <button className="btn btn-catalog mt-3"><NavLink to="/catalog" className="nav-link">Каталог</NavLink></button>
                            </div>
                         </div>
                    </div>
                </div>
                
            </div>
        </header>
    )
   } else {
        return (
            <></>
        )
   }
}

export default Header;