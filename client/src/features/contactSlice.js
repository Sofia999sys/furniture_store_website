import { createSlice } from "@reduxjs/toolkit"
import { createAsyncThunk } from "@reduxjs/toolkit"


const loadContactInfo = createAsyncThunk("contact/loadContactInfo", async() => {
    const response = await fetch("/api/contacts/general", {
        method: "GET"
    })
    const data = await response.json()
    console.log(data)
    console.log(data[0])
    return data[0];
})
const createContactInfo = createAsyncThunk("contact/createContactInfo", async({address, phone, email}, thunkAPI) => {
    const response = await fetch("/api/contacts/general", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({address, phone, email})
    })
    const data = await response.json()
    return data;
    
})
const createSchedule = createAsyncThunk("contact/createSchedule", async(schedule) => {
    console.log(schedule)
   console.log(JSON.stringify(schedule))

    const response = await fetch("/api/contacts/schedule", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(schedule)
    })
    const data = await response.json()
    console.log(data)
})
const loadScheduleInfo = createAsyncThunk("contact/loadScheduleInfo", async() => {
    const response = await fetch("/api/contacts/schedule", {
        method: "GET"
    })
    const data = await response.json()
    console.log(data)
    return data;
})
const updateContactInfo = createAsyncThunk("contact/updateContactInfo", async({address, phone, email}) => {
    const response = await fetch(`/api/contacts/general/update`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({address, phone, email})
    })
    const data = await response.json()
    console.log(data)
    console.log(data.result[0])
    return data.result[0];
})
const contactSlice = createSlice({
    name: "contact",
    initialState: {
        general_info: [],
        schedule: []
    },
    extraReducers: (builder) => {
        builder
            .addCase(loadContactInfo.fulfilled, (state, action) => {
                state.general_info = action.payload;
            })
            .addCase(updateContactInfo.fulfilled, (state, action) => {
                state.general_info = action.payload;
            })
            .addCase(loadScheduleInfo.fulfilled, (state, action) => {
                state.schedule = action.payload
            })
    }
})
export { createSchedule, loadScheduleInfo, createContactInfo, loadContactInfo, updateContactInfo}
export default contactSlice.reducer