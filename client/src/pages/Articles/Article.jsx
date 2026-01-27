import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
function Article({id, image, title, description, date}) {
    console.log(id)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const openArticle = (id) => {
        navigate(`/articles/full/${id}`)
    }
    return (
        <div className="article-container" onClick={() => openArticle(id)}>
            <div className="article-img">
                <img src={`http://localhost:3000/uploads/${image}`} />
            </div>
            <div className="article-content-preview">
                <h5>{title}</h5>
                <p>{description}</p>
            </div>
            <div className="d-flex details">
                <div className="publishing-date">{date}</div>
            </div>
        </div>
    )
}

export default Article;