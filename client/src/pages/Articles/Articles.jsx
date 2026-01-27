import { useSelector } from "react-redux";
import Article from "./Article"
function Articles() {
    const articles = useSelector((state) => state.articles.articles)
    return (
        <>
        <h1 className="my-4">Статьи</h1>
        <div className="grid-row-3">
            {
                articles.map((article) => (
                    <Article id={article.article_id} image={article.imagename} title={article.title} description={article.description} date={article.date} />
                ))
            }
        </div>

        </>
    )
}

export default Articles;