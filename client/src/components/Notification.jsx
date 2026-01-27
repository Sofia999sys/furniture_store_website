import { useEffect, useState } from "react";
function Notification({message, duration=3000, setShowInput}) {
    const [ isVisible, setIsVisible ] = useState(true)
    useEffect(() => {
        const timerId = setTimeout(() => {
            setIsVisible(false)
            setShowInput(false)
        }, duration)
        return () => {
            clearTimeout(timerId)
        }
    }, [duration])
    if(!isVisible) return null;
    return (
        <div className="alert alert-light w-50" role="alert">{message}</div>
    )
}
export default Notification;