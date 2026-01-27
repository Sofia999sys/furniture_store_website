import { useDispatch, useSelector } from "react-redux";
import { deleteProduct} from "../../../../features/productSlice"
import { closeConfirmDeleteModal } from "../../../../features/uiSlice";
function ConfirmDeleteModal({id, setIDtoDelete}) {
    const dispatch = useDispatch();
    const handleCancel = () => {
        setIDtoDelete(null)
        dispatch(closeConfirmDeleteModal())
    }
    const handleDelete = (id) => {
        dispatch(deleteProduct(id))
        dispatch(closeConfirmDeleteModal())
        setIDtoDelete(null)
        
    }

    
    return (
        <div className="delete-product-modal">
            <h4>Вы действительно хотите удалить этот товар?</h4>
            <div className="d-flex gap-1">
                <button className="btn cancel-btn" onClick={handleCancel}>Cancel</button>
                <button className="btn delete-product-btn" onClick={() => handleDelete(id)}>Delete</button>
            </div>
        </div>
    )
}
export default ConfirmDeleteModal;