import PhoneInput from "./PhoneInput";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux"
import { sendContactInfo } from "../features/applicationsSlice"
import ApplicationConfirmationNotification from "./ApplicationConfirmationNotification";
function ContactUsForm() {
    const [ name, setName ] = useState("")
    const [ phone, setPhone ] = useState("")
    const applicationSuccess = useSelector((state) => state.applications.applicationSuccess)
    console.log(applicationSuccess)
    const dispatch = useDispatch()
    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(sendContactInfo({name, phone}))
        setName("")
        setPhone("")
    }
    return (
        <>
        <div className="contact-us-block">
            <div className="image">
                <img src="/images/Rectangle 1716.png" />
            </div>
            <div className="contact-form-container">
                <h2>Нужна помощь с выбором?</h2>
                <p>Наши специалисты с радостью помогут Вам оставьте свой номер телефона!</p>
                <form className="d-flex flex-column align-items-center" onSubmit={handleSubmit}>
                    <div className="d-flex gap-3">
                        <input type="text" placeholder="Как вас зовут?" className="form-control" value={name} onChange={(e) => setName(e.target.value)}/>
                        <PhoneInput value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </div>
                    <button className="btn btn-contact-us">Связаться с нами</button>
                </form>
            </div>
        </div>
        {
            applicationSuccess && (
                <ApplicationConfirmationNotification />
            )
        }
        </>
    )
}

export default ContactUsForm;