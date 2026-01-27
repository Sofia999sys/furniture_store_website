import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux"
import { createProduct, loadCategories } from "../../../../features/productSlice"
import { loadCategoryAttributes } from "../../../../features/productSlice";
//import { createProductCharacteristics } from "../../../../features/productSlice";
function AddProductForm() {
    const dispatch = useDispatch()
    const categories = useSelector((state) => state.products.categories)
    console.log(categories)
    const imgPlaceholder = "/images/image 28.png"
    const [ productName, setProductName ] = useState("");
    const [ sku, setSku ] = useState("")
    const [ productDescription, setProductDescription ] = useState("");
    const [ productPrice, setProductPrice ] = useState(1000);
    const [ percentOfDiscount, setPercentOfDiscount ] = useState(0);
    const [ discountedPrice, setDiscountedPrice] = useState(productPrice)
    const [ startDate, setStartDate ] = useState(null);
    const [ endDate, setEndDate ] = useState(null);
    const [ uploadedImageUrl, setUploadedImageUrl ] = useState(imgPlaceholder);
    const [ uploadedImage, setUploadedImage ] = useState(null)
    const [ uploadedFile, setUploadedFile ] = useState(null)
    const [ category, setCategory ] = useState(categories[0].name)
    
    useEffect(() => {
        dispatch(loadCategoryAttributes({category}))
    }, [category])

    const attributes = useSelector((state) => state.products.categoryAttributes)
    const [inputs, setInputs ] = useState([
    ])
    useEffect(() => {
        if(attributes) {
            setInputs(attributes.map((item) => ({ ...item, name: item.attribute_name, value: ""})))
        }
    }, [attributes])
    const handleChange = (id, e) => {
        console.log(id)
        setInputs(prev => prev.map(item => item.category_attribute_id == id? { ...item, value: e.target.value}: item ))
    }
    const handlePrice = (e) => {
        setProductPrice(e.target.value)
       
    }
    useEffect(() => {
        if(percentOfDiscount != 0) {
            setDiscountedPrice(productPrice - (productPrice * ("0" + percentOfDiscount)))
        } else if(percentOfDiscount == 0) {
            setDiscountedPrice(productPrice)
        }
    }, [productPrice])
    const handleSetDiscount = (e) => {
        if(productPrice) {
            setPercentOfDiscount(e.target.value)
            let result = productPrice -(productPrice * ("0."+percentOfDiscount));
            setDiscountedPrice(result)
        }
    }
    const handleImageChange = (e) => {
        if(e.target.files[0] && e.target.files.length > 0) {
            const image = e.target.files[0];
            const imageUrl = URL.createObjectURL(image)
            setUploadedImageUrl(imageUrl)
            setUploadedImage(image)
        }
    }
    const handleFileChange = (e) => {
         if(e.target.files[0] && e.target.files.length > 0) {
            const file = e.target.files[0];
            setUploadedFile(file)
        }
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData()
        formData.append("name", productName)
        formData.append("sku", sku)
        formData.append("description", productDescription)
        formData.append("price", productPrice)
        formData.append("discountedPrice", discountedPrice)
        formData.append("discount_start_date", startDate)
        formData.append("discount_end_date", endDate)
        formData.append("image", uploadedImage)
        formData.append("file", uploadedFile)
        
        formData.append("category", category)
        inputs.map((input) => {
                
            formData.append(`attribute_value`, input.value)
            formData.append("attribute_name", input.attribute_name)
            formData.append("input_type", input.input_type )
            formData.append(`category_attribute_id`, input.category_attribute_id)
            

        })
        dispatch(createProduct(formData))
        setProductName("")
        setProductDescription("")
        setProductPrice("")
        setSku("")
        setPercentOfDiscount(0)
        setStartDate(null)
        setEndDate(null)
        setCategory(categories[0].name)
        setInputs(attributes.map((item) =>  ({ ...item, name: item.attribute_name, value: ""})))
        setUploadedImageUrl(imgPlaceholder)
    }

    return (
            
        <form onSubmit={handleSubmit} encType="multipart/form-data" className="add-product-form my-3">
            <div className="d-flex gap-3">
                <div className="form-section form-section-55">
                    <h4>Базовые детали</h4>
                    <div className="form-group">
                        <label htmlFor="productTitleInput" className="form-label">Наименование товара</label>
                        <input type="text" id="productTitleInput" className="form-control" value={productName} onChange={(e) => setProductName(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="skuInput" className="form-label">Артикул</label>
                        <input type="text" id="skuInput" className="form-control" value={sku} onChange={(e) =>  setSku(e.target.value)} />
                    </div>
                    <div className="forn-group">
                        <label htmlFor="descriptionInput" className="form-label">Описание товара</label>
                        <textarea id="descriptionInput" className="form-control" value={productDescription} onChange={(e) => setProductDescription(e.target.value)} />
                    </div>
                    <h4>Цена</h4>
                    <div className="form-group">
                        <label htmlFor="priceInput" className="form-label">Цена товара</label>
                        <input type="number" min="0" id="priceInput" className="form-control" value={productPrice} onChange={(e) => setProductPrice(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="discountedPriceInput" className="form-label">Цена со скидкой (укажите %)</label>
                        <div className="discount-input-container">
                            <input type="number" min="0" id="discountedPriceInput" className="form-control" value={percentOfDiscount} onChange={handleSetDiscount} />

                            <span className="discounted-price-output">Итоговая цена: {discountedPrice}</span>
                        </div>
                        <div></div>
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
                    <div className="d-flex gap-3 my-3">
                        <button type="button" className="btn save-to-drafts-btn">Сохранить в черновики</button>
                        <button type="submit" className="btn publish-btn">Опубликовать</button>
                    </div>
                </div>
                <div className="form-section form-section-45">
                    <h4>Загрузка изображения товара</h4>
                    <div className="image-upload-container">
                        <div className="img-block">
                            <img src={uploadedImageUrl} />
                        </div>
                        <div className="upload-input-container">
                            <label htmlFor="fileInput" className="form-label file-input-label">Загрузить</label>
                            <input type="file" id="fileInput" accept="images/*" onChange={handleImageChange}  />
                            <span id="fileName"></span>
                        </div>
                    </div>
                    <h4>Категории</h4>
                    <div className="form-group">
                        <label htmlFor="categorySelect" className="form-label">Категори</label>
                        <select id="categorySelect" className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                            {
                                categories.map((category) => (
                                    <option key={category.category_id} value={category.name}>{category.name}</option>
                                ))
                            }
                        </select>
                    </div> 
                    {
                        category && (
                            inputs.map((value) => {
                                console.log(value)
                               if(value.input_type != "file") {
                               return <div key={value.category_attribute_id}>
                                    <label htmlFor={value.category_attribute_id} className="form-label">{value.attribute_name}</label>
                                    <input type="text" id={value.category_attribute_id} className="form-control" required value={value.value} onChange={(e) => handleChange(value.category_attribute_id, e)}  />
                                </div>
                               } else {
                                return <div key={value.category_attribute_id}>
                                    <label htmlFor={value.attribute_name} className="form-label">{value.attribute_name}</label>
                                    <input type="file" id={value.attribute_name} accept="images/*" className="form-control" required onChange={handleFileChange} />
 
                                </div>
                               }
                            }
                            ))
                        
                    

                    }
                </div>
            </div>

        </form>
    )
    
}
export default AddProductForm;