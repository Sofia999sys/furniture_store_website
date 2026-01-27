import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadFullArticle } from "../../features/articlesSlice";
function FullArticle() {
    const {id} = useParams()
    console.log(id)
    const dispatch = useDispatch()
    const [ articleLoaded, setArticleLoaded ] = useState(false)
    useEffect(() => {
        dispatch(loadFullArticle(id)).then(() => setArticleLoaded(true))
    }, [])
    const content = useSelector((state) => state.articles.fullArticle)
    console.log(content)
    console.log(content)
    const paragraphs = content.paragraphs;
    console.log(paragraphs)
    let sortedParagraphs = []
    if(articleLoaded) {
        sortedParagraphs = paragraphs.reduce((acc, curr) => {
        const index = acc.findIndex(item => item.paragraph_count > curr.paragraph_count)
        if(index === -1) {
            acc.push(curr)
        } else {
            acc.splice(index, 0, curr)
        }
        return acc;
    }, [])
    }
    console.log(sortedParagraphs)


    
        return (
            <>
            {
                articleLoaded && (
                    <h1 className="full-article-heading">{content.main_content[0].title}</h1>
                )
            }
            <div className="full-article-img">
                {
                    articleLoaded && (
                        <img src={`http://localhost:3000/uploads/${content.main_content[0].imagename}`} />
                    )
                }
            </div>
            {
                articleLoaded && (
                    <p className="main-paragraph">{content.main_content[0].description}</p>
                )
            }
            {
                articleLoaded && (
                    sortedParagraphs.map((paragraph) => (
                        <p className="my-4">{paragraph.paragraph_value}</p>
                    ))
                 )
            }  
        
            </>
        )
    
}
export default FullArticle;