import { useState, useEffect } from "react"
import { useSelector, useDispatch } from "react-redux";
import { openConfirmDeleteModal } from "../../../../features/uiSlice";
import { openProductEditModal } from "../../../../features/uiSlice";
import { getProductInfoBySKU } from "../../../../features/productSlice";
import ProductEditModal from "../components/ProductEditModal";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
function ProductsList() {
    const products = useSelector((state) => state.products.products)
    const isOpenDeleteModal = useSelector((state) => state.ui.isOpenDeleteModal)
    const isOpenProductEditModal = useSelector((state) => state.ui.isOpenProductEditModal)
    const dispatch = useDispatch()
    const [ activeBtn, setActiveBtn ] = useState('all')  
    const [ IDtoDelete, setIDtoDelete ] = useState(null)
    const [ productIDToEdit, setProductIDToEdit ] = useState(null)
    const [ sku, setSku ] = useState("")
    const [ productBySkuFound, setProductBySkuFound ] = useState(false)
     const productInfoBySku = useSelector((state) => state.products.productInfoBySku)
    const handleOpenProductEditModal = (id) => {
        dispatch(openProductEditModal())
        setProductIDToEdit(id)
    }
    const handleConfirmDelete = (id) => {
        dispatch(openConfirmDeleteModal())
        setIDtoDelete(id)
    }
    const handleFindProduct = () => {
        dispatch(getProductInfoBySKU({sku})).then(() => setProductBySkuFound(true))
    }
    return (
        <>
        <h1 className="h1">Список товаров</h1>
       
        <div className="table-wrapper">
            <div className="products-selection">
                <div className="btns">
                    <button className={activeBtn === "all" ? 'active btn' : 'btn all-products-btn'} onClick={() => setActiveBtn("all")}>Все товары</button>
                    <button className={activeBtn === "drafts" ? "active" : "btn drafts-btn"} onClick={() => setActiveBtn("drafts")}>Черновики</button>
                    <button className={activeBtn === "out-of-stuck" ? "active" : "btn out-of-stuck-btn"} onClick={() => setActiveBtn("out-of-stuck")}>Распродано</button>
                </div>
                <form className="search-product-form">
                    <div className="search-container">
                        <input type="search" className="form-control search-product-input" value={sku} onChange={(e) => setSku(e.target.value)} placeholder="Поиск продукта по артикулу" />
                        <span onClick={handleFindProduct}><img src="/images/search-01.png" /></span>
                    </div>
                </form>
            </div>
            <table className="table products-list-table table-striped">
                <thead>
                    <tr>
                        <th>No.</th>
                        <th>Товар</th>
                        <th>Создан</th>
                        <th>Цена</th>
                        <th>Действия</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        products.map((product) => (
                            <tr key={product.product_id}>
                                <td>{product.product_id}</td>
                                <td>{product.name}</td>
                                <td>{product.date}</td>
                                <td>{parseFloat(product.price)}</td>
                                <td>
                                    <button className="btn update-product-btn" onClick={() => handleOpenProductEditModal(product.product_id)}><img src="/images/edit-contained.png"/></button>
                                    <button className="btn confirm-delete-btn" onClick={() => handleConfirmDelete(product.product_id)}><img src="/images/Frame (2).png"/></button>
                                </td>
                            </tr>
                            
                        ))
                    }
                </tbody>
            </table>
        </div>
        {
            isOpenDeleteModal && (
                <ConfirmDeleteModal id={IDtoDelete} setIDtoDelete={setIDtoDelete} />
            )
        }
        {
            isOpenProductEditModal && (
                <ProductEditModal id={productIDToEdit} />
            )
        }
        {
            productBySkuFound && (
                <ProductEditModal id={productInfoBySku.product_id} productBySkuFound={productBySkuFound} setProductBySkuFound={setProductBySkuFound} />
            )
        }
       
        </>
    )
}

export default ProductsList;