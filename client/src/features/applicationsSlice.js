import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";

const sendContactInfo = createAsyncThunk("contact/sendContactInfo", async({name, phone}, thunkAPI) => {
    const response = await fetch("/api/applications", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({name, phone})
    })
    const data = await response.json()
    if(!response.ok) {
        return thunkAPI.rejectWithValue(data)
    } else {
        return data[0];
    }
})

const loadApplicationsList = createAsyncThunk("contact/loadApplicationsList", async() => {
    const response = await fetch("/api/applications")
    const data = await response.json()
    return data;
})
const closeApplication = createAsyncThunk("contact/closeApplication", async(id) => {
    const response = await fetch(`/api/applications/close/${id}`, {
        method: "PUT"
    });
    const data = await response.json()
    return data.rows[0];
})

const getApplicationsStatistics = createAsyncThunk("contact/getApplicationsStatistics", async() => {
    const response = await fetch("/api/applications/total")
    const data = await response.json()
    return data;
})

const applicationsSlice = createSlice({
    name: "applications",
    initialState: {
        applications: [],
        totalApplications: {},
        applicationSuccess: false
    },
    reducers: {
        setApplicationSuccessToFalse: (state) => {
            state.applicationSuccess = false
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(sendContactInfo.fulfilled, (state, action) => {
                state.applications.push(action.payload)
                state.applicationSuccess = true
            })
            .addCase(loadApplicationsList.fulfilled, (state, action) => {
                state.applications = action.payload
            })
            .addCase(closeApplication.fulfilled, (state, action) => {
                state.applications = state.applications.map((application) => application.application_id === action.payload.application_id ? action.payload : application)
            })
            .addCase(getApplicationsStatistics.fulfilled, (state, action) => {
                state.totalApplications = action.payload;
            })
    }
})
export const { setApplicationSuccessToFalse} = applicationsSlice.actions;
export { sendContactInfo, loadApplicationsList, closeApplication, getApplicationsStatistics };
export default applicationsSlice.reducer;