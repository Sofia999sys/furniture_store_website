import { useState } from "react"
import { useDispatch } from "react-redux";
import { createCategoryAttribute } from "../../../../features/productSlice"; 
function CreateCategoryAttributes() {
    const [ categoryName, setCategoryName ] = useState("");
    const [ attribute, setAttribute ] = useState("")
    const [ checked, setIsChecked ] = useState(false)
    const handleChange = (e) => {
        setIsChecked(e.target.checked)
    }
    const dispatch = useDispatch()
    const handleSubmit = (e) => {
        e.preventDefault()
        if(checked) {
            dispatch(createCategoryAttribute({categoryName, attribute, input_type:"file"}))
        } else {
            dispatch(createCategoryAttribute({categoryName, attribute, input_type: "text"}))
        }
        setCategoryName("")
        setAttribute("")
    }
    return (
        <form className="create-category-attribute my-3" onSubmit={handleSubmit}>
            <h3>Задать характеристику категории</h3>
            <div className="form-group">
                <label htmlFor="category-name" className="form-label">Введите название категории</label>
                <input type="text" id="category-name" className="form-control" value={categoryName} onChange={(e) => setCategoryName(e.target.value)} />
            </div>
            <div className="form-group">
                <label htmlFor="attribute" className="form-label">Введите название характеристики</label>
                <input type="text" id="attribute" className="form-control" value={attribute} onChange={(e) => setAttribute(e.target.value)} />
            </div>
            <div className="d-flex gap-1 align-items-center">
                <label className="form-label">генерировать файловый инпут для загрузки изображений
                <input type="checkbox" checked={checked} onChange={handleChange}/>
                </label>
            </div>
            <button type="submit" className="btn btn-create-attribute my-2">Сохранить</button>
        </form>
    )
}

export default CreateCategoryAttributes;