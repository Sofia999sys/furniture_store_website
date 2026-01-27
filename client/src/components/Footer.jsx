import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
function Footer() {
    const isAdmin = useSelector((state) => state.auth.isAdmin)
    const contactInfo = useSelector((state) => state.contact.general_info)
    const categories = useSelector((state) => state.products.categories)
    if(!isAdmin) {
        return (
            <footer>
                <div className="container d-flex flex-column justify-content-center align-items-center h-100">
                    <div className="grid-row-4">
                        <div className="d-flex flex-column justify-content-center gap-1">
                            <div className="logo">
                                <img src="/images/Vector (24).png" />
                            </div>
                            <p>Фабрика G&G 2022</p>
                            <p>&copy; Все права защищены</p>
                        </div>
                        <div className="d-flex flex-column gap-1">
                            {
                                contactInfo && (
                                    <>
                                        <div className="phone">{contactInfo.phone}</div>
                                        <p>{contactInfo.address}</p>
                                        <p>{contactInfo.email}</p>
                                    </>
                                )
                            }
                        </div>
                        <div className="d-flex flex-column gap-1">
                            {
                                categories && (
                                    categories.map((category) => (
                                        <NavLink to={`/${category.name}`} className="nav-link">{category.name}</NavLink>
                                    ))
                               )
                            }
                        </div>
                        <div className="d-flex flex-column gap-1">
                            <NavLink to="/delivery" className="nav-link">Доставка</NavLink>
                            <NavLink to="/articles" className="nav-link">Статьи</NavLink>
                            <NavLink to="/about" className="nav-link">О нас</NavLink>
                        </div>
                    </div>
                </div>
            </footer>
        )
    } else {
        return (
            <></>
        )
    }
}
export default Footer;