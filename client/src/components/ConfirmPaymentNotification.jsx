import { useEffect, useState} from "react"
import { useDispatch } from "react-redux"
import { closeConfirmPaymentModal } from "../features/uiSlice"
import { setOrderPlacingToFalse } from "../features/ordersSlice"
function ConfirmPaymentNotification({duration=3000}) {
    console.log("CONfirm")
    const dispatch = useDispatch()
    
    useEffect(() => {
        const timerId = setTimeout(() => {
            dispatch(closeConfirmPaymentModal())
            dispatch(setOrderPlacingToFalse())
        }, duration)
        return () => {
            clearTimeout(timerId)
        }
    }, [closeConfirmPaymentModal])
    
    
    return(
        <div className="confirm-payment-modal-overlay">
        <div className="confirmPaymentModal">
            <h2>Оплата прошла успешно</h2>
            <p>Спасибо за покупку!</p>
        </div>
        </div>
    )
}
export default ConfirmPaymentNotification;