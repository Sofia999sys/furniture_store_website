import { useEffect, useState} from "react"
import { useDispatch } from "react-redux"
import { setCategoryDeletionErrorToFalse } from "../features/productSlice"
function ErrorNotification({message, duration=3000, state}) {
    const [ isVisible, setIsVisible ] = useState(true)
    const dispatch = useDispatch()
    useEffect(() => {
        const timerId = setTimeout(() => {
            setIsVisible(false)
            dispatch(state())
        }, duration)
        return () => {
            clearTimeout(timerId)
        }
    }, [duration])
    if(!isVisible) return null;
    return (
        <div className="error-notification-overlay">
        <div className="error-notification-modal" >{message}</div>
        </div>
    )
}

export default ErrorNotification;