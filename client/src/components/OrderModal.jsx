import { useDispatch } from "react-redux";
import { closeOrderModal } from "../features/uiSlice";
import { useNavigate } from "react-router-dom";
function OrderModal({productId, imagename, price, title, quantity}) {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const handleCloseOrderModal = () => {
        dispatch(closeOrderModal())
    }
    const navigateToOrder = () => {
        const orderData = {productId: productId, imagename: imagename, quantity: quantity, title: title, price: price}
        navigate("/order", { state: {orderData}})
        dispatch(closeOrderModal())
    }
    return (
        <div className="order-modal-overlay">
        <div className="order-modal">          
            <div className="closeOrderModalBtn">
                <button className="btn close-order-modal-btn" onClick={handleCloseOrderModal}>X</button>
            </div>
            <h2>Заказ товара</h2>
            <div className="order-details">
                <div className="d-flex align-items-center gap-2">
                    <div className="order-img">
                        <img src={`http://localhost:3000/uploads/${imagename}`} />
                    </div>
                    <div className="title">{title}</div>
                </div>
                <div className="guantity">x{quantity}</div>
                <div className="price">{price}Р</div>     
            </div>
            <button className="btn order-btn" onClick={navigateToOrder}>Оформить заказ</button>
        </div>
        </div>
    )
}

export default OrderModal;