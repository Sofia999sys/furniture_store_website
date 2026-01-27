import { useSelector, useDispatch } from "react-redux"
import { useEffect, useState } from "react"
import { loadCategories } from "../features/productSlice"
import { loadArticles } from "../features/articlesSlice"
import { loadContactInfo } from "../features/contactSlice"
import { loadInteriorDoors } from "../features/productSlice"
import { useLocation } from "react-router-dom"
function Main({children}) {
    const location = useLocation()
    let url;
    const dispatch = useDispatch()
    const [darkScheme, setDarkScheme ] = useState(false)
    const isAdmin = useSelector((state) => state.auth.isAdmin)
    useEffect(() => {
        dispatch(loadCategories())
    }, [])
    useEffect(() => {
        dispatch(loadArticles())
    }, [])
     useEffect(() => {
        dispatch(loadContactInfo())
    },[])
     useEffect(() => {
         dispatch(loadInteriorDoors())
    }, [])
    useEffect(() => {
        url = location.pathname;
        console.log(url)
        if(url === "/about") {
            setDarkScheme(true)
        } else {
            setDarkScheme(false)
        }
    }, [location])
    
    return (
        <>
            {
                isAdmin && (
                    <div className="flex-grow-1">{children}</div>
                    
                )
            }
            {
                !isAdmin && !darkScheme && (
                    <div className="flex-grow-1">
                        <div className="container py-4">{children}</div>
                    </div>
                )
            }
            {
                !isAdmin && darkScheme && (
                    <div className="flex-grow-1 h-100 dark-bg">
                        <div className="container dark-bg py-4">{children}</div>
                    </div>
                )
            }
            
        </>
    )
}

export default Main;