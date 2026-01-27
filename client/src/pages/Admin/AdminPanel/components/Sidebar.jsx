import { NavLink } from "react-router-dom"
function Sidebar() {
    return (
        <div className="sidebar min-vh-100">
            <div className="main_menu">
                <h2>Главное меню</h2>
                <nav>
                    <div className="nav-item">
                        <div className="icon">
                            <img src="/images/mingcute_home-4-fill.png" />
                        </div>
                        <NavLink className="nav-link" to="/admin/dashboard">Dashboard</NavLink>
                    </div>
                    <div className="nav-item">
                        <div className="icon">
                            <img src="/images/icons8-messages-50.png" />
                        </div>
                        <NavLink className="nav-link" to="/admin/applications">Заявки</NavLink>
                    </div>
                    <div className="nav-item">
                        <div className="icon">
                            <img src="/images/Cart.png" />
                        </div>
                        <NavLink className="nav-link" to="/admin/order/management">Управление заказами</NavLink>
                    </div>
                    <div className="nav-item">
                        <div className="icon">
                            <img src="/images/users.png" />
                        </div>
                        <NavLink className="nav-link" to="/admin/customers">Покупатели</NavLink>
                    </div>
                    <div className="nav-item">
                        <div className="icon">
                            <img src="/images/circle-square.png" />
                        </div>
                        <NavLink className="nav-link" to="/admin/categories">Категории</NavLink>
                    </div>
                    <div className="nav-item">
                        <div className="icon">
                            <img src="/images/famicons_card-outline.png" />
                        </div>
                        <NavLink className="nav-link" to="/admin/transactions">Транзакции</NavLink>
                    </div>
                </nav>
            </div>
            <div className="product_management">
                <h2>Товары</h2>
                <div className="nav-item">
                    <div className="icon">
                        <img src="/images/circle-plus.png" />
                    </div>
                    <NavLink className="nav-link" to="/admin/products">Добавить товар</NavLink>
                </div>
                <div className="nav-item">
                    <div className="icon">
                        <img src="/images/fluent-mdl2_product-list.png" />
                    </div>
                    <NavLink className="nav-link" to="/admin/list">Список товаров</NavLink>
                </div>
            </div>
            <div className="articles">
                <h2>Статьи</h2>
                <div className="nav-item">
                    <div className="icon">
                        <img src="/images/icons8-articles-24.png" />
                    </div>
                    <NavLink className="nav-link" to="/admin/articles">Статьи и новости</NavLink>
                </div>
            </div>
            <div className="contacts">
                <h2>Об организации</h2>
                <div className="nav-item">
                    <div className="icon"></div>
                    <NavLink className="nav-link" to="/admin/contacts">Контактная информация</NavLink>
                </div>
            </div>
            <div className="admin-management">
                <h2>Админ</h2>
                <div className="nav-item">
                    <div className="icon">
                        <img src="/images/user-profile-circle.png" />
                    </div>
                    <NavLink className="nav-link" to="/admin/create">Admin role</NavLink>
                </div>
            </div>
        </div>
    )
}
export default Sidebar;