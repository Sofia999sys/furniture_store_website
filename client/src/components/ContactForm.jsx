import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { sendContactInfo } from "../features/applicationsSlice"
import ApplicationConfirmationNotification from "./ApplicationConfirmationNotification"
function ContactForm() {
    const [ name, setName ] = useState("")
    const [ phone , setPhone ] = useState("")
    const applicationSuccess = useSelector((state) => state.applications.applicationSuccess)
    const dispatch = useDispatch()
    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(sendContactInfo({name, phone}))
        setName("")
        setPhone("")
    }
    return (
        <>
        <div className="d-flex contact-us-block">
            <div className="contact-form-description">
                <div className="w-75">
                    <h1>Связаться с нами</h1>
                    <p>Наши специалисты с радостью помогут Вам, оставьте свой номер телефона</p>
                </div>
            </div>
            <div className="contact-form-container">
                <form className="contact-us-form" onSubmit={handleSubmit}>
                    <div className="d-flex w-100 gap-2">
                        <input type="text" placeholder="Как вас зовут?" className="form-control" value={name} onChange={(e) => setName(e.target.value)} />
                        <input type="text" placeholder="Ваш телефон" className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </div>
                    <button className="btn btn-contact-us mt-3 w-100">Связаться с нами</button>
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

export default ContactForm;