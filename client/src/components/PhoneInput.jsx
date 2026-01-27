import { IMaskInput } from "react-imask"
function PhoneInput({phone, onChange}) {
    return (
        <IMaskInput mask={'+{7}(000) 000-00-00'} placeholder="+7(999) 000-00-00" value={phone} onChange={onChange} />
    )
}

export default PhoneInput;