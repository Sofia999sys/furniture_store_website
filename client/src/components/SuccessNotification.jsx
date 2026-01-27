import { useDispatch } from "react-redux"
import { useEffect, useState } from "react"
function SuccessNotification({message, duration=1500, state}) {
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
        <div className="success-notification-overlay">
            <div className="success-notification-modal" >{message}</div>
        </div>
    )
}

export default SuccessNotification;