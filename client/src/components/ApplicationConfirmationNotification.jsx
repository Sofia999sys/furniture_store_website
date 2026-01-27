import { useState, useEffect } from "react"
import { useDispatch } from "react-redux"
import { setApplicationSuccessToFalse } from "../features/applicationsSlice"
function ApplicationConfirmationNotification({duration=2000}) {
   const dispatch = useDispatch()
   const [ isVisible, setIsVisible] = useState(true)
    useEffect(() => {
        const timerId = setTimeout(() => {
            setIsVisible(false)
            dispatch(setApplicationSuccessToFalse())
        }, duration)
        return () => {
            clearTimeout(timerId)
        }
    }, [duration])
    if(!isVisible) return null;
    return(
        <div className="confirm-application-modal-overlay">
        <div className="confirmApplicationModal">
            <h2>Заявка отправлена успешно!</h2>
            <p>Наш менеджер свяжется с вами в ближайшее время</p>
        </div>
        </div>
    )
}

export default ApplicationConfirmationNotification