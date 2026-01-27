import { useState } from "react"
import { useDispatch, useSelector } from "react-redux";
import { createCategory } from "../../../../features/productSlice";
function CreateCategory() {
    const [ category, setCategory ] = useState("");
    const [ selectedImage, setSelectedImage ] = useState(null)
    const handleImageChange = (e) => {
        if(e.target.files[0] && e.target.files.length > 0 ) {
            const image = e.target.files[0];
            setSelectedImage(image);
        }
    }
    const dispatch = useDispatch()
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData()
        console.log(formData)
        formData.append('image', selectedImage);
        formData.append('category', category)
        dispatch(createCategory(formData))
        setCategory("")
        setSelectedImage("")
    }
    return (
        <form encType="multipart/form-data" onSubmit={handleSubmit} className="create-category-form my-3">
            <h3>Создать категорию</h3>
            <div className="form-group mb-3">
                <label htmlFor="categoryInput" className="form-label">Создать новую категорию</label>
                <input type="text" id="categoryInput" className="form-control" value={category} onChange={(e) => setCategory(e.target.value)}/>
            </div>
            <div className="form-group">
                <label htmlFor="categoryImage" className="form-label">Выберите изображение для категории</label>
                <input type="file" id="categoryImage" className="form-control" name="image" accept="images/*" onChange={handleImageChange} />
            </div>
            <button type="submit" className="btn category-btn my-2">Создать категорию</button>
        </form>
        
    )
}

export default CreateCategory;