import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";

const getCustomersStatistics = createAsyncThunk("customers/getCustomersStatistics", async({currentPage, limit}) => {
    const response = await fetch(`/api/customers?page=${currentPage}&limit=${limit}`)
    const data = await response.json()
    return data;
})

const getNewCustomers = createAsyncThunk("customers/getNewCustomers", async() => {
    const response = await fetch("/api/customers/new")
    const data = await response.json()
    return data;
})
const getCustomerInfo = createAsyncThunk("customers/getCustomerInfo", async(id) => {
    console.log(id)
    const response = await fetch(`/api/customers/customer_data/${id}`)
    const data = await response.json()
    return data;
})
const customersSlice = createSlice({
    name: "customers",
    initialState: {
        customers: [],
        newCustomers: [],
        customerInfo: {}
    },
    extraReducers: (builder) => {
        builder
            .addCase(getCustomersStatistics.fulfilled, (state, action) => {
                state.customers = action.payload;
            })
            .addCase(getNewCustomers.fulfilled, (state, action) => {
                state.newCustomers = action.payload;
            })
            .addCase(getCustomerInfo.fulfilled, (state, action) => {
                state.customerInfo = action.payload;
            })
    }
})

export { getCustomersStatistics, getNewCustomers, getCustomerInfo }
export default customersSlice.reducer