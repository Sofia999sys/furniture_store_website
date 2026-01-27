import { useDispatch } from "react-redux";
import { deleteCategory } from "../../../../features/productSlice";
function CategoryDetails({selected, setSelected}) {
    const dispatch = useDispatch()
    const handleDeleteCategory = (id) => {
        dispatch(deleteCategory(id))
        setSelected(null)
    }
    return (
        <div className="category-details-card">
            <button className="btn close-category-details" onClick={() => setSelected(null)}>X</button>
            <div className="category-img">
                <img src={`http://localhost:3000/uploads/${selected.image}`} />
            </div>
            <div className=" category-content">
                <p className="category-title px-3">{selected.name}</p>
                <button className="btn btn-delete-category" onClick={() => handleDeleteCategory(selected.id)}>Delete Category</button>
            </div>
        </div>
    )
}

export default CategoryDetails;