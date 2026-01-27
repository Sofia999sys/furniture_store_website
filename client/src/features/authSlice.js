import { createSlice } from "@reduxjs/toolkit"
import { createAsyncThunk } from "@reduxjs/toolkit"

const loginAdmin = createAsyncThunk("auth/loginAdmin", async({ login, password}, thunkAPI) => {
    const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({login, password})
    })
    const data = await response.json()
    console.log(data)
    if(!response.ok) {
        return thunkAPI.rejectWithValue(data)
    } else {
        return data;
    }

})

const authSlice = createSlice({
    name: "auth",
    initialState: {
        isAdmin: false,
    },
    extraReducers: (builder) => {
        builder
            .addCase(loginAdmin.fulfilled, (state) => {
                state.isAdmin = true;
            })
    }
})
export { loginAdmin} 
export default authSlice.reducer;