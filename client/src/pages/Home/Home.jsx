import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { loadInteriorDoors } from "../../features/productSlice"
import { loadFurniture } from "../../features/productSlice"
import { loadWallPanels } from "../../features/productSlice"
import { loadStairs } from "../../features/productSlice"
import { loadArticles } from "../../features/articlesSlice"
import ShowcaseItem from "../../components/ShowcaseItem"
import ContactUsForm from "../../components/ContactUsForm"
import Article from "./../Articles/Article";
import ApplicationConfirmationNotification from "../../components/ApplicationConfirmationNotification"
function Home() {
    const [ activeBtn, setActiveBtn ] = useState("interior-doors-btn")
    const [ articlesLoaded, setArticlesLoaded ] = useState(false)
    const applicationSuccess = useSelector((state) => state.applications.applicationSuccess)
    const dispatch = useDispatch()
    useEffect(() => {
         dispatch(loadInteriorDoors())
    }, [])
    useEffect(() => {
        dispatch(loadArticles()).then(() => setArticlesLoaded(true))
    }, [])
    const interiorDoors = useSelector((state) => state.products.interiorDoors)
    const furniture = useSelector((state) => state.products.furniture)
    const wallPanels = useSelector((state) => state.products.wallPanels)
    const articles = useSelector((state) => state.articles.articles)
    const showInteriorDoors = () => {
        setActiveBtn("interior-doors-btn")
    }
    const showFurniture = () => {
        setActiveBtn("kitchen-furniture-btn")
        dispatch(loadFurniture())
    }
    const showWallPanels = () => {
        setActiveBtn("wall-panels-btn")
        dispatch(loadWallPanels())
    }
    const showStairs = () => {
        setActiveBtn("stairs-btn")
        dispatch(loadStairs())
    }
    const showFurnitureFacades = () => {
        setActiveBtn("furniture-facades-btn")
    }
    return (
        <>
        <div className="hero-image-container">
            <div className="hero-content">
                <h1>Classic Wood Stile</h1>
                <p className="p-brown">Enterior-exterior</p>
                <p>Приглашает к сотрудничеству архитекторов, дизайнеров и строителей</p>
                <button className="btn details-btn">Подробнее</button>
            </div>
        </div>
        <h2 className="my-3">Витрина товаров</h2>
        <div className="categories-btns">
            <button className={activeBtn === "interior-doors-btn" ? "btn active interior-doors-btn": "btn interior-doors-btn"} onClick={showInteriorDoors}>МЕЖКОМНАТНЫЕ ДВЕРИ</button>
            <button className={activeBtn === "kitchen-furniture-btn" ? "btn active kitchen-furniture-btn" : "btn kitchen-furniture-btn"} onClick={showFurniture}>КУХНИ</button>
            <button className={activeBtn === "wall-panels-btn" ? "btn active wall-panels-btn": "btn wall-panels"} onClick={showWallPanels}>СТЕНОВЫЕ ПАНЕЛИ</button>
            <button className={activeBtn === "stairs-btn" ? "btn active stairs-btn" : "btn stairs-btn"} onClick={showStairs}>ЛЕСТНИЦЫ</button>
            <button className={activeBtn === "furniture-facades-btn" ? "btn active furniture-facades-btn": "btn furniture-facades-btn"} onClick={showFurnitureFacades}>МЕБЕЛЬНЫЕ ФАСАДЫ</button>
        </div>
        <div className="grid-row-3 showcase-container">
            {
                interiorDoors && activeBtn === "interior-doors-btn" && (
                    interiorDoors.map((item) => (             
                        <ShowcaseItem id={item.product_id} name={item.name} price={item.price} discountedPrice={item.discountedPrice} discountEndDate={item.discount_end_date} image={item.imagename}/>               
                    ))
                )        
            }
            {
                furniture && activeBtn === "kitchen-furniture-btn" && (
                    furniture.map((item) => (   
                        <ShowcaseItem id={item.product_id} name={item.name} price={item.price} discountedPrice={item.discountedPrice} discountEndDate={item.discount_end_date} image={item.imagename} />
                    ))
                )
            }
            {
                wallPanels && activeBtn === "wall-panels-btn" && (
                    wallPanels.map((item) => (
                        <ShowcaseItem id={item.product_id} name={item.name} price={item.price} discountedPrice={item.discountedPrice} discountEndDate={item.discount_end_date} image={item.imagename} />
                    ))
                    
                )
            }
    
        </div>
        <ContactUsForm />
        
        <div className="d-flex justify-content-between my-3">
            <h2 className="my-3">Новые статьи</h2>
            <button className="btn all-articles-btn">Все статьи</button>
        </div>
        <div className="grid-row-3">
            {
                articlesLoaded && articles && (
                    articles.map((article) => (
                        <Article id={article.article_id} image={article.imagename} title={article.title} description={article.description} date={article.date} />
                    ))
            )
            }
        </div>
        </>
    )
}
export default Home;