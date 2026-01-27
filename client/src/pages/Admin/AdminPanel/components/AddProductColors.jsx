import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { findBySku } from "../../../../features/productSlice";
import { createProductColor } from "../../../../features/productSlice";
function AddProductColors() {
    const [ sku, setSku ] = useState("")
    const [ loaded, setLoaded ] = useState(false)
    const [ colorName, setColorname ] = useState("")
    const [ uploadedColorFile, setUploadedColorFile ] = useState(null)
    const [ covering, setCovering ] = useState("")
    const dispatch = useDispatch()
     const handleFindBySku = () => {
        dispatch(findBySku(sku)).then(() => setLoaded(true))
    }

    
    const handleFileChange = (e) => {
        if(e.target.files[0] && e.target.files.length > 0) {
            const colorImage = e.target.files[0];
            setUploadedColorFile(colorImage)
        }
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        const formData = new FormData();
        if(colorName.trim() === "" || uploadedColorFile === null) {
            console.log("fields must not be empty")
        } else {
            formData.append("sku", sku)
            formData.append("colorName", colorName)
            formData.append("color-file", uploadedColorFile)
            formData.append("coveringName", covering)
        }
        dispatch(createProductColor(formData));
        setColorname("")
        setCovering("")
        setUploadedColorFile(null)
    }
    return (
        <form encType="multipart/form-data" onSubmit={handleSubmit} className="add-color-form my-3">
            <h4>Добавить цвет продукта</h4>
            <div className="form-group">
                <label htmlFor="product-sku" className="form-label">Введите артикул</label>
                <input type="text" className="form-control" value={sku} onChange={(e) => setSku(e.target.value)} />
            </div>
            <button type="button" className="btn find-by-sku-btn my-4" onClick={handleFindBySku} >Найти</button>
            {
                loaded && (
                    <>
                     <div className="form-group">
                        <label htmlFor="colorName" className="form-label">Название цвета</label>
                        <input type="text" id="colorName" className="form-control" value={colorName} onChange={(e) => setColorname(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="color-image" className="form-label">Выберите образец цвета</label>
                        <input type="file" id="color-image" className="form-control" accept="images/*" onChange={handleFileChange} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="covering-name" className="form-label">Название материала покрытия</label>
                        <input type="text" id="covering-name" className="form-control" value={covering} onChange={(e) => setCovering(e.target.value)} />
                    </div>
                    <button className="btn save-color-btn my-4">Сохранить</button>
    
            </>
                )
            }
        
        </form>
    )
}
export default AddProductColors;