import Map from "./components/Map"
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loadContactInfo, loadScheduleInfo } from "../../features/contactSlice";
import ContactForm from "../../components/ContactForm";
function Contacts() {
    const [ contactInformationLoaded, setContactInformationLoaded ] = useState(false)
    const [ scheduleLoaded, setScheduleLoaded ] = useState(false)
    const dispatch = useDispatch()
    useEffect(() => {
        dispatch(loadContactInfo()).then(() => setContactInformationLoaded(true))
    },[])
    useEffect(() => {
       dispatch(loadScheduleInfo()).then(() => setScheduleLoaded(true))
    }, [])
    const contactInfo = useSelector((state) => state.contact.general_info)
    const schedule = useSelector((state) => state.contact.schedule)
    let groupedWorkTime = {}
    let groupedWorkTimeArr = []
    if(scheduleLoaded) {
        groupedWorkTime = schedule.reduce((acc, curr) => {
            const opening = curr.opening_time;
            const closing = curr.closing_time;
            if(!acc[opening]) acc[opening] = {}
            if(!acc[opening][closing]) acc[opening][closing] = []
            acc[opening][closing].push(curr)
            return acc;
        }, {})
    }
    groupedWorkTimeArr.push(groupedWorkTime)
    let groupedTime = []
    groupedWorkTimeArr.forEach(item => {
        for(let key in item) {
            for(let i in item[key]) {
                groupedTime.push(item[key][i])
            }
        }
    })
    let groupStart = [];
    let groupEnd = []
      groupedTime.map((group) => {
        console.log(group)
                        group.map((day, index, arr) => {
                            if(index == 0) { groupStart.push({day:day.day, opening:day.opening_time, closing: day.closing_time})}
                            if(index == arr.length - 1) { groupEnd.push({day:day.day})}
                        })
                    })
    let scheduleGroups = []
    for(let i = 0; i < groupStart.length; i++) {
        scheduleGroups.push({start:groupStart[i].day, end:groupEnd[i].day, opening: groupStart[i].opening, closing: groupStart[i].closing})    
    }

    return (
        <>
        <h1 className="my-4">Контакты</h1>
        <div className="d-flex justify-content-between">
            <div className="general-info-block">
                <p className="light">Адрес:</p>
                {
                    contactInfo && (
                        <div className="info">{contactInfo.address}</div>
                    )
                }
                <p className="light">Режим работы</p>
                
                {
                    scheduleLoaded && schedule && (
                        
                        scheduleGroups.map((group) => (
                            <div>{group.start}-{group.end} {group.opening.slice(0, 5)}-{group.closing.slice(0, 5)}</div>
                        ))
                            
                    )
                
                }
                
                <p className="light">Телефон</p>
                {
                   contactInformationLoaded&& contactInfo && (
                        
                        <div className="info burgundy">
                        
                        </div>
                    )
                }
                
                <p className="light">Почта и социальные сети</p>
                {
                   contactInformationLoaded && contactInfo && (
                        <iv className="burgundy">{contactInfo.email}</iv>
                    )
                }
            </div>
            <div className="map-container">
                {
                    contactInformationLoaded && contactInfo && (
                        <Map />
                    )
                }
            
            </div>
            
        </div>
        <ContactForm />
        </>
    )
}
export default Contacts;