import { useState, useEffect, useDebugValue } from "react";
import { loadFullProductInformation } from "../../../../features/productSlice";
import { useDispatch, useSelector } from "react-redux";
import { updateProduct } from "../../../../features/productSlice";
import { closeProductEditModal } from "../../../../features/uiSlice";
function ProductEditModal({id, productBySkuFound=false, setProductBySkuFound}) {
    console.log(id)
    const dispatch = useDispatch()
    const mainProductData = useSelector((state) => state.products.mainProductData)
    console.log(mainProductData)
    let initialPrice;
    let initialDescription;
    let initialPercentOfDiscount;
    let initialDiscountedPrice;
    let initialStartDate;
    let initialEndDate;
    const [ loaded, setLoaded ] = useState(false)
     useEffect(() => {
        if(loaded) {
            initialPrice = parseFloat(mainProductData[0].price)
            initialDescription = mainProductData[0].description
            initialPercentOfDiscount = mainProductData[0].percentOfDiscount
            initialDiscountedPrice = mainProductData[0].discountedPrice
            initialStartDate = mainProductData[0].discount_start_date
            initialEndDate = mainProductData[0].discount_end_date
            setProductPrice(initialPrice)
            setProductDescription(initialDescription)
            setPercentOfDiscount(initialPercentOfDiscount)
            setDiscountedPrice(initialDiscountedPrice)
            setStartDate(initialStartDate != "0000-00-00" ? initialStartDate : null)
            setEndDate(initialEndDate != "0000-00-00"? initialEndDate : null )
        }
    }, [loaded])
   

    const [productPrice, setProductPrice ] = useState("")
    const [ percentOfDiscount, setPercentOfDiscount ] = useState(0);
    const [ discountedPrice, setDiscountedPrice] = useState("")
    const [ startDate, setStartDate ] = useState(null);
    const [ endDate, setEndDate ] = useState(null);
    const [ productDescription, setProductDescription ] = useState("")
    useEffect(() => {
        console.log(id)
        dispatch(loadFullProductInformation(id)).then(() => setLoaded(true))
        }, [])
   
    const handleSetDiscount = (e) => {
        if(productPrice) {
            setPercentOfDiscount(e.target.value)
            let result = productPrice -(productPrice * ("0."+percentOfDiscount));
            setDiscountedPrice(result)
        }
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        dispatch(updateProduct({id, price: productPrice, description: productDescription, discountedPrice: discountedPrice, discount_start_date: startDate, discount_end_date: endDate}))
        dispatch(closeProductEditModal())
        if(productBySkuFound) {
            setProductBySkuFound(false)
        }
    }
    return (
        <div className="product-edit-modal">
            <h4>Редактирование товара</h4>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="price" className="form-label">Цена:</label>
                    <input type="number" id='price' className="form-control" value={productPrice} onChange={(e) => setProductPrice(e.target.value)} />
                </div>
                <div className="form-group">
                    <label htmlFor="discountedPriceInput" className="form-label">Цена со скидкой (укажите %)</label>
                    <div className="discount-input-container">
                        <input type="number" min="0" id="discountedPriceInput" className="form-control" value={percentOfDiscount} onChange={handleSetDiscount} />
                        <span className="discounted-price-output">Итоговая цена: {discountedPrice}</span>
                    </div>
                </div>   
                <h4>Срок</h4>
                <div className="d-flex gap-2">
                    <div className="start-date-container">
                        <label htmlFor="startDateInput" className="form-label">Старт</label>
                        <div className="date-input-container">
                            <input type="date" id="startDateInput" className="form-control" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                            <span className="selected-date">{startDate}</span>
                        </div>
                    </div>
                    <div className="end-date-container">
                        <label htmlFor="endDateInput" className="form-label">Окончание</label>
                        <div className="date-input-container">
                            <input type="date" id="endDateInput" className="form-control" value={endDate} onChange={(e) => setEndDate(e.target.value)}/>
                            <span className="selected-date">{endDate}</span>
                        </div>
                    </div>
                </div>
                <div className="form-group">
                    <label htmlFor="description" className="form-label">Описание:</label>
                    <textarea id="description" className="form-control" value={productDescription} onChange={(e) => setProductDescription(e.target.value)} />
                </div>
                <button className="btn edit-product-btn">Сохранить изменения</button>
            </form>
        </div>
    )
}
export default ProductEditModal;