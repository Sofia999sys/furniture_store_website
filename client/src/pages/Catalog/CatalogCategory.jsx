import { useParams, NavLink, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getCategoryNameById, loadProductsByCategoryId } from "../../features/productSlice"
import { filterByPrice } from "../../features/productSlice"
import ShowcaseItem from "../../components/ShowcaseItem"
function CatalogCategory() {
    const { id } = useParams()
    const location = useLocation()
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(loadProductsByCategoryId({id, currentPage}))
    }, [location])
    useEffect(() => {
        dispatch(getCategoryNameById(id))
    }, [location])
    const categories = useSelector((state) => state.products.categories)
    const products = useSelector((state) => state.products.productsByCategory)
    const categoryName = useSelector((state) => state.products.categoryName)
    const totalPages = useSelector((state) => state.products.totalPages)
    const [ minPrice, setMinPrice ] = useState("")
    const [ maxPrice, setMaxPrice ] = useState("")
    const [ showFiltered, setShowFiltered ] = useState(false)
    const [ currentPage, setCurrentPage ] = useState(1)
    const showFilteredByPrice = () => {
        dispatch(filterByPrice({minPrice, maxPrice, id, currentPage}))
        setShowFiltered(true)
    }
    useEffect(() => {
        if(showFiltered) {
        dispatch(filterByPrice({minPrice, maxPrice, id, currentPage}))
        }
    }, [currentPage])
    const resetPriceFilter = () => {
        setMinPrice("")
        setMaxPrice("")
        setShowFiltered(false)
    }
    useEffect(() => {
        dispatch(loadProductsByCategoryId({id, currentPage}))
    }, [currentPage])

    const filteredByPrice = useSelector((state) => state.products.filteredByPrice)
    console.log(filteredByPrice)
    return (
        <>
        {
            categoryName && (
                <h1 className="my-4">{categoryName}</h1>
            )
        }
        <div className="product-catalog">
            <div className="side-menu gap-2">
                <div className="nav-items my-4">
                    {
                        categories && (
                            categories.map((category) => {
                                const categoryName = category.name;
                                const categoryId=category.category_id
                                return <div className="nav-item">
                                    <NavLink to={`/catalog/category/${categoryId}`} className="nav-link">{categoryName}</NavLink>
                                </div>
                           })
                        )
                    }
                </div>
                <div className="price-range">
                    <h3 className="my-3">Ценовой диапазон</h3>
                    <div className="d-flex gap-2">
                        <div className="form-group">
                            <label htmlForm="min-price" className="form-label">От</label>
                            <input id="min-price" type="number" className="form-control" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="max-price" className="form-label">До</label>
                            <input id="max-price" type="number" className="form-control" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)}/>
                        </div>
                    </div>
                    <div className="d-flex gap-2">
                    <button className="btn show-filtered-by-price-btn my-3" onClick={showFilteredByPrice}>Показать</button>
                    <button className="btn reset-btn my-3" onClick={resetPriceFilter}>Сбросить</button>
                    </div>
                </div>
            </div>
            <div className="products-container">
                {
                    products && !showFiltered && (
                        products.map((product) => (
                            <ShowcaseItem id={product.product_id} name={product.name} price={product.price} image={product.imagename} discountedPrice={product.discountedPrice} discountEndDate={product.discount_end_date} />
                        ))
                    )
                }
                {
                    filteredByPrice && showFiltered && (
                        filteredByPrice.map((product) => (
                            <ShowcaseItem id={product.product_id} name={product.name} price={product.price} image={product.imagename} discountedPrice={product.discountedPrice} discountEndDate={product.discount_end_date} />
                        ))
                    )
                }
            </div>
        </div>
         <div className="pages-btns">
                <button className="prev-page-btn btn" onClick={() => setCurrentPage(prev => prev > 1 ? prev - 1 : prev)}>Предыдущие</button>
                <button className="next-page-btn btn" onClick={() => setCurrentPage(prev => prev < totalPages ? prev + 1 : prev )}>Следующие</button>
         </div>
        </>
    )
}

export default CatalogCategory;