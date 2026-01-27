import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { postArticle } from "../../../../features/articlesSlice";
function CreateArticle() {
    const [ title, setTitle ] = useState("");
    const [ description, setDescription ] = useState("");
    const [ uploadedImage, setUploadedImage] = useState(null)
    const [ paragraphInputs, setParagraphInputs] = useState([])
    const [ showSelect, setShowSelect ] = useState(false);
    const [ selectedHeading, setSelectedHeading ] = useState("h1")
    const [ after, setAfter ] =useState(2)
    const [ count, setCount ] = useState(2)
    const [ headingValue, setHeadingValue ] = useState("")
    const [ headingCount, setHeadingCount ] = useState(2)
    const [ headingInputs, setHeadingInputs ] = useState([])
    const dispatch = useDispatch()
    const handleImageChange = (e) => {
        if(e.target.files[0]) {
            const image = e.target.files[0];
            setUploadedImage(image)
        }
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('image', uploadedImage);
        formData.append("title", title);
        formData.append("description", description)
        paragraphInputs.map((paragraph) => {
            formData.append("paragraph_count", paragraph.count)
            formData.append("value", paragraph.value)
        })
        dispatch(postArticle(formData))
        setTitle("")
        setDescription("")
        setParagraphInputs([])
        setUploadedImage(null)
    }
    const addParagraph = (e) => {
        e.preventDefault()
        setCount(prevCount => prevCount + 1)
        console.log(count)
        setParagraphInputs( prevInputs => [...prevInputs, {count: count, paragraph_count: `paragraph-${count}`, value: ""}])
    }
    const handleChange = (id, e) => {
        console.log(id)
        setParagraphInputs(prev => prev.map(input => input.count === id? { ...input, value: e.target.value} : input))
    }
    useEffect(() => {
            console.log(paragraphInputs)
        }, [paragraphInputs])
     // heading textarea   
    const showHeadingSelect = () => {
        setShowSelect(true)
    }
    const handleSaveHeading = () => {
        setHeadingCount(prev => prev + 1)
        setHeadingInputs(prev => [...prev, {heading_count: headingCount, heading_tag: selectedHeading, heading_value: headingValue, after: after}])
        setHeadingValue("")
        setShowSelect(false)
    }
    useEffect(() => {
        console.log(headingInputs)
    }, [headingInputs])
    return (
        <form encType="multipart/form-data" onSubmit={handleSubmit} className="create-article-form">
            <h3>Создание статей</h3>
            <div className="form-group">
                <label htmlFor="title" className="form-label">Название статьи</label>
                <input type="text" id="title" className="form-control" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div> 
            <div className="form-group">
                <label htmlFor="description" className="form-label">Контент</label>
                <textarea id="description" className="form-control" value={description} onChange={(e) => setDescription(e.target.value)}></textarea>
            </div>
            <div className="form-group">
                <label htmlFor="image" className="form-label">Загрузите изображение</label>
                <input type="file" id="image" className="form-control" accept="images/*" onChange={handleImageChange} />
            </div>
            {
                paragraphInputs && (
                    paragraphInputs.map((input) => (
                        <>
                        <div className="form-group">
                            <label htmlFor={input.paragraph_count} className="form-label">Параграф {input.count}</label>
                            <textarea id={input.paragraph_count} className="form-control" value={input.value} onChange={(e) => handleChange(input.count, e)}></textarea>
                        </div>
                        </>
                    ))
                )
            }
            {
                showSelect && (
                    <div>
                        <div className="form-group my-3">
                            <select id="heading-select" className="form-select w-25" value={selectedHeading} onChange={(e) => setSelectedHeading(e.target.value) }>
                                <option value="h1">h1</option>
                                <option value="h2">h2</option>
                                <option value="h3">h3</option>
                                <option value="h4">h4</option>
                                <option value="h5">h5</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label htmlFor="heading-content" className="form-label">Введите заголовок</label>
                            <textarea className="form-control w-25" value={headingValue} onChange={(e) => setHeadingValue(e.target.value)}></textarea>
                        </div>
                        <div className="form-group mt-2">
                            <p>После какого параграфа поместить заголовок?</p>
                            <select className="form-select w-25" value={after} onChange={(e) => setAfter(e.target.value)}>
                                {
                                    paragraphInputs.map((input) => (
                                        <option value="2">После {input.count} параграфа</option>
                                    ))
                                }
                            </select>
                        </div>
                        <button type="button" className="btn save-heading-btn" onClick={handleSaveHeading}>Сохранить заголовок</button>
                    </div>
                    
                )
            }
            <div className="d-flex justify-content-between">
                <div className="d-flex">
                    <button type="button" className="btn add-heading-btn">Добавить заголовок</button>
                    <button type="button" className="btn add-paragraph-btn" onClick={addParagraph}>Добавть параграф</button>
                </div>
                <button className="btn create-article-btn">Создать статью</button>
            </div>
        </form>
    )
}
export default CreateArticle;