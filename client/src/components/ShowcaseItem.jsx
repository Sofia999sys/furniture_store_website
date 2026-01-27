import { useNavigate } from "react-router-dom";
function ShowcaseItem({id, name, price, discountedPrice, discountEndDate, image}) {
    const navigate = useNavigate()
    const now = new Date().toDateString();
    const discountEnd = new Date(discountEndDate).toDateString
    const handleOpenProduct = () => {
        navigate(`/catalog/category/product/${id}`)
    }
    return (
        <div className="showcase-card" onClick={handleOpenProduct}>
            <div className="product-info">
            <div className="title">{name}</div>
            <div className="d-flex gap-2">
                {
                    discountedPrice !== price && now < discountEnd && (
                        <>
                        <div className="discounted-price discount-color">{discountedPrice}Р</div>
                        <div className="line-through-red discount-color">{price}Р</div>
                        </>
                    )
                }
                {
                    discountedPrice == price && (
                        <div className="price">{price}Р</div>
                    )
                }
            </div>
            </div>
            <div className="product-image">
                <img src={`http://localhost:3000/uploads/${image}`} />
            </div>
            <div className="d-flex justify-content-end my-2">
                <button className="btn purchase-btn">Купить</button>
            </div>
        </div>
    )
}

export default ShowcaseItem;