import { IMaskInput } from "react-imask";
import { useState } from "react";
import { useIMask } from "react-imask";
import IMask from "imask"
import { closePaymentForm } from "../features/uiSlice";
import { useDispatch, useSelector } from "react-redux";
import { orderProduct } from "../features/ordersSlice";
import { openConfirmPaymentModal } from "../features/uiSlice";
function PaymentForm({address, username, productId, phone, email, deliveryMethodId, paymentMethodId, title, price, quantity, sum}) {
    const dispatch = useDispatch()
    const handleClose = () => {
        dispatch(closePaymentForm())
    }

    const [ cardNumber, setCardNumber ] = useState("")
    const [cardType, setCardType ] = useState("")
    const [ expiryDate, setExpiryDate ] = useState("")
    const maskOptions = {
        mask: "MM / YY",
        overwrite: true,
        autofix: true,
        lazy: false,
        blocks: {
            MM: {
                mask: IMask.MaskedRange,
                from: 1,
                to: 12,
                maxLength: 2,
                placeholderChar: "M"
            },
            YY: {
                mask: IMask.MaskedRange,
                from: 0,
                to: 99,
                maxLength: 2,
                placeholderChar: "Y"
            }
        }
    }
    const {
        ref, 
        value: maskedValue,
        setValue: setMaskedValue,
        masked,
    } = useIMask(maskOptions, {
        onAccept: (value, mask) => {
            setExpiryDate(value)
        }
    })
    const handleSubmit = (e) => {
        e.preventDefault()
        dispatch(orderProduct({address: address, product_id: productId, username: username, phone: phone, email: email, price: price, quantity: quantity, delivery_method_id: deliveryMethodId, payment_method_id: paymentMethodId, sum: sum, payment: "paid"}))
        dispatch(closePaymentForm())
        dispatch(openConfirmPaymentModal())
    } 
    return (
        <div className="payment-modal-overlay">
            <div className="payment-modal">
                <div className="closePaymentModalBtn">
                    <button className="btn close-payment-modal-btn" onClick={handleClose}>X</button>
                </div>
                <div className="summary border-bottom-white">
                    <h2>Информация о товаре</h2>
                    <div className="product-title">Наименование товара: {title}</div>
                    <div className="product-price">Цена: {parseFloat(price)}Р</div>
                    <div className="amount">Кол-во: {quantity}</div>
                </div>
                <h2>Оплата банковской картой</h2>
                <form className="d-flex flex-column gap-3 mb-3">
                    <div className="form-group">
                        <label htmlFor="card-number" className="form-label">Введите номер вашей карты</label>
                        <div className="relative">
                            <IMaskInput mask="0000 0000 0000 0000" value={cardNumber} onAccept={(value, mask) => {
                                if(value.startsWith('4')) {
                                    setCardType('Visa')
                                    setCardNumber(value)
                                } else if(value.startsWith('5')) {
                                    setCardType('Mastercard')
                                    setCardNumber(value)
                                } else if(value.startsWith('2')) {
                                    setCardType("МИР")
                                    setCardNumber(value)
                                } else {
                                    setCardNumber(value)
                                    setCardType("")
                                }
                                }} definitions={{'0': /[0-9]/}} unmask={true} id="card-number" name="card-number" className="form-control" />
                            <div className="card-icon">
                                {
                                    cardType == "Visa" && (
                                        <img src="/images/visa_349221.png" />
                                    )
                                }
                                {
                                    cardType == "Mastercard" && (
                                        <img src="/images/card_11378185.png" />
                                    )
                                }
                                {
                                    cardType == "МИР" && (
                                        <img src="/images/icons8-мир-48.png" />
                                    )
                                }
                            </div>
                        </div>
                    </div>
                    <div className="d-flex gap-3">
                        <IMaskInput id="expiry-date" value={expiryDate} onChange={(e) => setExpiryDate(e.target.value)} mask={maskOptions.mask} blocks={maskOptions.blocks} autofix={maskOptions.autofix} placeholderChar={maskOptions.placeholderChar} lazy={maskOptions.lazy} placeholder="мм/гг" type="text" inputMode="numeric" className="form-control"/>               
                        <IMaskInput id="cvc" mask="000" definitions={{'0': /\d/}}type="number" placeholder="CVC/CVV" className="form-control" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="name" className="form-label">Имя на карте</label>
                        <input type="text" id="name" className="form-control" />
                    </div>
                    <div className="d-flex оustify-content-between">
                        <div className="w-50">К оплате: {sum}Р</div>
                        <button className="btn purchase-btn" onClick={handleSubmit}>Оплатить</button>
                    </div>
                </form>
            </div>
        </div>
    )
}
export default PaymentForm;