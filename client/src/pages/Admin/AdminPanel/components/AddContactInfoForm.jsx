import { useState } from "react"
import { useDispatch } from "react-redux"
import { createSchedule } from "../../../../features/contactSlice"
import { createContactInfo } from "../../../../features/contactSlice"
import { updateContactInfo } from "../../../../features/contactSlice"
function AddContactInfoForm() {
    const [ address, setAddress ] = useState("")
    const [ phone, setPhone] = useState("")
    const [ email, setEmail] = useState("")
    const [ checkedItems, setCheckedItems ] = useState({
        mon: false,
        "tue": false,
        "wed": false,
        "thu": false,
        "fri": false,
        "sat": false,
        sun: false
    })
    const [ openingTime, setOpeningTime ] = useState({
        "mon" : '09:00',
        "tue" : '09:00',
        "wed" : '09:00',
        "thu" : '09:00',
        "fri" : '09:00',
        "sat" : '09:00',
        "sun" : '09:00'
    })
    const [ closingTime, setClosingTime ] = useState({
        "mon" : '18:00',
        "tue" : '18:00',
        "wed" : '18:00',
        "thu" : "18:00",
        "fri" : "18:00",
        "sat" : "18:00",
        "sun" : "18:00"
    })
    const handleChange = (e) => {
        const { value, checked } = e.target;
        
            setCheckedItems((prev) => ({
                ...prev,
                [value]: checked
            }))
            
        console.log(checkedItems)
    }
    const handleOpening = (e) => {
        const { name, value } = e.target;
        setOpeningTime(prev => ({
            ...prev,
            [name]: value,
        }))
        
        console.log(openingTime)
    }
    const handleClosing = (e) => {
        const { name, value} = e.target;
        setClosingTime(prev => ({
            ...prev,
            [name]: value,
        }))
        console.log(closingTime)
    }
    const dispatch = useDispatch()
    const scheduleSubmit = (e) => {
        e.preventDefault();
        console.log("checked items")
        console.log(checkedItems)
        const schedule = {
            monday: {
                opening: openingTime.mon,
                closing: closingTime.mon
            },
            tuesday: {
                opening: openingTime.tue,
                closing: closingTime.tue
            },
            wednesday: {
                opening: openingTime.wed,
                closing: closingTime.wed
            },
            thursday: {
                opening: openingTime.thu,
                closing: closingTime.thu
            },
            friday: {
                opening: openingTime.fri,
                closing: closingTime.fri
            },
            saturday: {    
                opening: openingTime.sat,
                closing: closingTime.sat

            },
            sunday: {
                opening: openingTime.sun,
                closing: closingTime.sun
            }
        }
        dispatch(createSchedule(schedule))
        console.log(schedule)
    }
    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(createContactInfo({address, phone, email}))
        setAddress("")
        setPhone("")
        setEmail("")
    }
    const handleUpdateContactInfo = () => {
        dispatch(updateContactInfo({address, phone, email}))
        setAddress("")
        setPhone("")
        setEmail("")
    }
    return (
        <>
        <form onSubmit={handleSubmit} className="add-contact-form my-3">
            <div className="form-froup">
                <label htmlFor="address" className="form-label">Адрес</label>
                <input type="text" id="address" className="form-control" value={address} onChange={(e) => setAddress(e.target.value)} />
            </div> 
            <div className="form-froup">
                <label htmlFor="phone" className="form-label">Телефон</label>
                <input type="tel" id="phone" className="form-control" placeholder="+7 (999) 000-00-00" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>
            <div className="form-group">
                <label htmlFor="email" className="form-label">Email</label>
                <input type="text" id="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)}/>
            </div>
         
                
            <button type="submit" className="btn save-contact-info-btn my-4">Сохранить</button>
            <button type="button" className="btn updata-contact-info-btn" onClick={handleUpdateContactInfo}>Изменить</button>
        </form>
        <form onSubmit={scheduleSubmit} className="add-schedule-form my-3">
            <div className="schedule">
                   <div className="d-flex">
                    <div className="day">Пн</div>
                    <label className="form-label mx-3">Выходной<input type="checkbox" value="mon" checked={checkedItems.value} onChange={handleChange} /></label>
                    <input type="time"  name="mon" className="form-control" value={openingTime.mon} onChange={handleOpening} />
                    <input type="time"  name="mon" className="form-control" value={closingTime.mon} onChange={handleClosing} />
                </div>
                <div className="d-flex">
                    <div className="day">Вт</div>
                    <label className="form-label mx-3">Выходной<input type="checkbox" value="tue" checked={checkedItems.value} onChange={handleChange} /></label>
                    <input type="time" name="tue" className="form-control" value={openingTime.tue} onChange={handleOpening} />
                    <input type="time"  name="tue" className="form-control" value={closingTime.tue} onChange={handleClosing} />
                </div>
                <div className="d-flex">
                    <div className="day">Ср</div>
                    <label className="form-label mx-3">Выходной<input type="checkbox" className="form-check" value="wed" checked={checkedItems.value} onChange={handleChange} /></label>
                    <input type="time" name="wed" className="form-control" value={openingTime.wed} onChange={handleOpening} />
                    <input type="time"  name="wed" className="form-control" value={closingTime.wed} onChange={handleClosing} />
                </div>
                <div className="d-flex">
                    <div className="day">Чт</div>
                    <label className="form-label mx-3">Выходной<input type="checkbox" value="thu" checked={checkedItems.value} onChange={handleChange} /></label>
                    <input type="time" name="thu" className="form-control" value={openingTime.thu} onChange={handleOpening} />
                    <input type="time"  name="thu" className="form-control" value={closingTime.thu} onChange={handleClosing} />
                </div>
                <div className="d-flex">
                    <div className="day">Пт</div>
                    <label className="form-label mx-3">Выходной<input type="checkbox" value="fri" checked={checkedItems.value} onChange={handleChange} /></label>
                    <input type="time" name="fri" className="form-control" value={openingTime.fri} onChange={handleOpening} />
                    <input type="time"  name="fri" className="form-control" value={closingTime.fri} onChange={handleClosing} />
                </div>
                <div className="d-flex">
                    <div className="day">Сб</div>
                    <label className="form-label mx-3">Выходной<input type="checkbox" value="sat" checked={checkedItems.value} onChange={handleChange} /></label>
                    <input type="time" name="sat" className="form-control" value={openingTime.sat} onChange={handleOpening} />
                    <input type="time"  name="sat" className="form-control" value={closingTime.sat} onChange={handleClosing} />
                </div>
                 <div className="d-flex">
                    <div className="day">Вс</div>
                    <label className="form-label mx-3">Выходной<input type="checkbox" value="sun" checked={checkedItems.value} onChange={handleChange} /></label>
                    <input type="time" name="sun" className="form-control" value={openingTime.sun} onChange={handleOpening} />
                    <input type="time"  name="sun" className="form-control" value={closingTime.sun} onChange={handleClosing} />
                </div>
            </div>
            <button type="submit" className="btn save-schedule-btn my-4">Сохранить</button>
        </form>
        </>
    )
}

export default AddContactInfoForm;