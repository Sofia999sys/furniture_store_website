import { useState, useEffect} from "react"
import { useDispatch, useSelector } from "react-redux"
import { findBySku } from "../../../../features/productSlice"
import { addProductCharacteristics } from "../../../../features/productSlice" 
import { addProductCharacteristicsMultipart } from "../../../../features/productSlice"
function AddProductCharacteristics() {
    const [ sku, setSku ] = useState("")
    const [ loaded, setLoaded ] = useState(false)
    const [ inputs, setInputs ] = useState([])
    const [uploadedFile, setUploadedFile ] = useState(null)
    const dispatch = useDispatch()
    const handleFindBySku = () => {
        dispatch(findBySku(sku))
        setLoaded(true)
    }
    
    const productCharacteristics = useSelector((state) => state.products.productCharacteristics)
    useEffect(() => {
        if(productCharacteristics) {
            setInputs(productCharacteristics.map((characteristic) => ({...characteristic, value: "" })))
        }
    }, [productCharacteristics])
    const handleChange = (id, e) => {
        setInputs(prev => prev.map(item => item.category_attribute_id === id ? {...item, value: e.target.value } : item))
    }
    const handleFileChange = (id, e) => {
        if(e.target.files[0] && e.target.files.length > 0) {
            const file = e.target.files[0];
            setUploadedFile(file)
        }
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        if(!inputs.find((input) => input.input_type == "file")) {
            dispatch(addProductCharacteristics({inputs, sku}))
            setInputs([])
            setLoaded(false)
        } else {
            const formData = new FormData()
            if(uploadedFile) {
                formData.append("file", uploadedFile)
            }
            formData.append("sku", sku)
            inputs.map((input) => {
                console.log(input)
            
                  formData.append("input_type", input.input_type)
                  formData.append(`attribute_value`, input.value)
                  formData.append("attribute_name", input.attribute_name)
                  formData.append(`category_attribute_id`, input.category_attribute_id)
            
              })
            dispatch(addProductCharacteristicsMultipart(formData))
            setInputs([])
            setLoaded(false)
        }
    }
    
    return (
        <>
        <form encType="multipart/form-data" onSubmit={handleSubmit} className="add-characteristics-form my-3">
            <h4>Добавить характеристики</h4>
            <div className="form-group">
                <label htmlFor="sku" className="form-label">Введите артикул товара</label>
                <input type="text" id="sku" className="form-control" value={sku} onChange={(e) => setSku(e.target.value)} />
            </div>
            <button type="button" className="btn find-by-sku-btn my-4" onClick={handleFindBySku}>Найти</button>
            {
                loaded && (
                    productCharacteristics.map((characteristic) => {
                        if(characteristic.input_type != "file") {
                            return<div className="form-group">
                                <label htmlFor={characteristic.attribute_name}>{characteristic.attribute_name}</label>
                                <input type="text" id={characteristic.attribute_name} className="form-control" required value={characteristic.value} onChange={(e) => handleChange(characteristic.category_attribute_id, e)} />
                            </div>
                        } else {
                            return<div className="form-group">
                                <label htmlFor={characteristic.attribute_name} className="form-label">{characteristic.attribute_name}</label>
                                <input type="file" id={characteristic.attribute_name} accept="images/*" className="form-control" required onChange={(e) => handleFileChange(characteristic.category_attribute_id, e)}/>
                            </div>
                        }
                    })
                )
            }
            {
                loaded && (
                    <button className="btn add-characteristics-btn my-4">Добавить</button>
                )
            }
        </form>
        </>
    )
}
export default AddProductCharacteristics;