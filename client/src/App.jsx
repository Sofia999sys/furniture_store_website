import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import "leaflet/dist/leaflet.css";
import "./styles/general.css";
import "./styles/btns.css";
import "./styles/admin.css";
import "./styles/modal.css";
import "./styles/home.css";
import "./styles/catalog.css";
import "./styles/articles.css";
import "./styles/contacts.css";
import "./styles/contactform.css"
import "./styles/about.css"
import "./styles/order.css"
import Header from "./components/Header";
import Footer from "./components/Footer";
import Main from "./components/Main";
import Home from "./pages/Home/Home";
import Delivery from "./pages/Delivery/Delivery";
import About from "./pages/About/About"
import Articles from "./pages/Articles/Articles";
import FullArticle from "./pages/Articles/FullArticle";
import Contacts from "./pages/Contacts/Contacts";
import Catalog from "./pages/Catalog/Catalog";
import Order from "./pages/Order/Order";
import OrderSuccess from "./pages/Order/OrderSuccess";
import CatalogCategory from "./pages/Catalog/CatalogCategory";
import CatalogProduct from "./pages/Catalog/CatalogProduct";
import AdminLogin from "./pages/Admin/AdminLogin";
import AdminPanel from "./pages/Admin/AdminPanel/AdminPanel";
import Dashboard from "./pages/Admin/AdminPanel/pages/Dashboard";
import OrderManagement from "./pages/Admin/AdminPanel/pages/OrderManagement";
import OrderDetails from "./pages/Admin/AdminPanel/pages/OrderDetails";
import Customers from "./pages/Admin/AdminPanel/pages/Customers";
import Categories from "./pages/Admin/AdminPanel/pages/Categories";
import Transactions from "./pages/Admin/AdminPanel/pages/Transactions";
import Products from "./pages/Admin/AdminPanel/pages/AddProducts";
import ProductsList from "./pages/Admin/AdminPanel/pages/ProductsList";
import ArticlesAdmin from "./pages/Admin/AdminPanel/pages/Articles";
import ContactInformation from "./pages/Admin/AdminPanel/pages/ContactInformation"
import AdminRoute from "./components/AdminRoute"
import ApplicationsManagement from "./pages/Admin/AdminPanel/pages/ApplicationsManagement";
import OrderPlacing from "./pages/Admin/AdminPanel/pages/OrderPlacing";
function App() {
  return (
    <div className="container-fluid- min-vh-100 d-flex flex-column">
      <Router>
        <Header />
        <Main>
          <Routes>
            <Route index element={<Home />} />
            <Route path="/delivery" element={<Delivery />} />
            <Route path="/articles" element={<Articles />} />
            <Route path="/articles/full/:id" element={<FullArticle />} />
            <Route path="/about" element={<About />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/catalog/category/:id" element={<CatalogCategory />} />
            <Route path="/catalog/category/name/:name" element={<CatalogCategory />} />
            <Route path="/catalog/category/product/:id" element={<CatalogProduct />} />
            <Route path="/order" element={<Order />} />
            <Route path="/order/success" element={<OrderSuccess />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminRoute><AdminPanel /></AdminRoute>} >
               <Route index element={<Navigate to="dashboard" />} />
               <Route path="dashboard" element={<Dashboard />} />
               <Route path="applications" element={<ApplicationsManagement />} />
               <Route path="order/placing" element={<OrderPlacing />} />
               <Route path="order/management" element={<OrderManagement />} />
               <Route path="order/details" element={<OrderDetails />} />
               <Route path="customers" element={<Customers />} />
               <Route path="categories" element={<Categories />} />
               <Route path="transactions" element={<Transactions />} />
               <Route path="products" element={<Products />} />
               <Route path="articles" element={<ArticlesAdmin />} />
               <Route path="list" element={<ProductsList />} />
               <Route path="contacts" element={<ContactInformation />} />
            </Route>
          </Routes>
        </Main>
        <Footer />
      </Router>
    </div>
  )
}

export default App
