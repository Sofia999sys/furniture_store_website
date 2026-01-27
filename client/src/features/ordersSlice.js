import { createSlice } from "@reduxjs/toolkit";
import { createAsyncThunk } from "@reduxjs/toolkit";


const orderProduct = createAsyncThunk("orders/orderProduct", async({address, product_id, username, phone, email, price, quantity, delivery_method_id, payment_method_id, sum, payment}, thunkAPI) => {
    const response = await fetch("/api/orders/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({address, product_id, username, phone, email, price, quantity, delivery_method_id, payment_method_id, sum, payment})
    })
    const data = await response.json()
    console.log(data)
    if(!response.ok) {
        return thunkAPI.rejectWithValue(data)
    }else {
        return data;
    }
})
const getOrdersStatistics = createAsyncThunk("orders/getOrdersStatistics", async() => {
    const response = await fetch("/api/orders/total")
    const data = await response.json()
    console.log(data)
    return data;
})
const getDeliveryMethodName = createAsyncThunk("orders/getDeliveryMethodName", async(delivery_method_id) => {
    const response = await fetch(`/api/orders/delivery_method?q=${delivery_method_id}`)
    const data = await response.json()
    console.log(data)
    return data;
})
const getPaymentMethodName = createAsyncThunk("orders/getPaymentMethodName", async(payment_method_id) => {
    const response = await fetch(`/api/orders/payment_method?q=${payment_method_id}`)
    const data = await response.json()
    console.log(data)
    return data;
})
const getSalesFullStatistics = createAsyncThunk("orders/getSalesFullStatistics", async() => {
    const response = await fetch("/api/sales/total")
    const data = await response.json()
    return data;
})
const getOrdersStatisticsForLastWeek = createAsyncThunk("orders/getOrdersStatisticsForLastWeek", async() => {
    const response = await fetch("/api/orders/statistics")
    const data = await response.json()
    return data;

})
const getTotalOrdersStatisticsForLastWeek = createAsyncThunk("orders/getTotalOrdersStatisticsForLastWeek", async() => {
    const response = await fetch("/api/orders/last_week/total")
    const data = await response.json()
    return data[0];
})
const getCompletedOrdersCountPerLastWeek = createAsyncThunk("orders/getCompletedOrdersCount", async(req, res) => {
    const response = await fetch("/api/orders/completed/count")
    const data = await response.json()
    return data[0];
})
const getFullOrdersInfo = createAsyncThunk("orders/getFullOrdersInfo", async(req, res) => {
    const response = await fetch("/api/orders/full_info")
    const data = await response.json()
    return data;
})
const getSalesStatisticsForLastWeek = createAsyncThunk("orders/getSalesStatisticsForLastWeek", async() => {
    const response = await fetch("/api/sales/statistics")
    const data = await response.json()
    return data;

})
const getBestSellingProducts = createAsyncThunk("orders/getBestSellingProducts", async() => {
    const response = await fetch("/api/orders/ondemand")
    const data = await response.json()
    return data;
})
const saveNewOrderStatus = createAsyncThunk("orders/saveNewOrderStatus", async({orderId, status}) => {
    const response = await fetch("/api/orders/status", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({orderId, status})
    })
    const data = await response.json()
    return data;
})
const getDeliveryInformation = createAsyncThunk("orders/getDeliveryInformation", async(orderId) => {
    const response = await fetch(`/api/orders/delivery/${orderId}`)
    const data = await response.json()
    return data;
})
const updateDeliveryPrice = createAsyncThunk("orders/updateDeliveryPrice", async({orderId, deliveryCost}) => {
    const response = await fetch("/api/orders/delivery/price", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({orderId, deliveryCost})
    })
    const data = await response.json()
    return data;
})
const updateDeliveryTime = createAsyncThunk("orders/updateDeliveryTime", async({orderId, deliveryTime}) => {
    const response = await fetch("/api/orders/delivery/time", {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({orderId, deliveryTime})
    })
    const data = await response.json()
    return data;
})
const markAsPaid = createAsyncThunk("orders/markAsPaid", async(orderId) => {
    const response = await fetch(`/api/orders/payment_status/${orderId}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        }
    })
})
const ordersSlice = createSlice({
    name: "orders",
    initialState: {
        orders: [],
        totalOrders: {},
        totalSales: {},
        deliveryMethodName: "",
        paymentMethodName: "",
        ordersPerLastWeek: [],
        salesPerLastWeek: [],
        bestSellingProducts: [],
        totalOrdersPerLastWeek: {},
        completedOrdersCount: {},
        fullOrdersInfo: [],
        deliveryInformation: {},
        orderPlacing: false
    },
    reducers: {
        setOrderPlacingToFalse: (state) => {
            state.orderPlacing = false
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(orderProduct.fulfilled, (state) => {
                state.orderPlacing = true
            })
            .addCase(getOrdersStatistics.fulfilled, (state, action) => {
                state.totalOrders = action.payload;
            })
            .addCase(getSalesFullStatistics.fulfilled, (state, action) => {
                state.totalSales = action.payload;
            })
            .addCase(getDeliveryMethodName.fulfilled, (state, action) => {
                state.deliveryMethodName = action.payload;
            })
            .addCase(getPaymentMethodName.fulfilled, (state, action) => {
                state.paymentMethodName = action.payload;
            })
            .addCase(getOrdersStatisticsForLastWeek.fulfilled, (state, action) => {
                state.ordersPerLastWeek = action.payload;
            })
            .addCase(getSalesStatisticsForLastWeek.fulfilled, (state, action) => {
                state.salesPerLastWeek = action.payload;
            })
            .addCase(getBestSellingProducts.fulfilled, (state, action) => {
                state.bestSellingProducts = action.payload
            })
            .addCase(getTotalOrdersStatisticsForLastWeek.fulfilled, (state, action) => {
                state.totalOrdersPerLastWeek = action.payload;
            })
            .addCase(getCompletedOrdersCountPerLastWeek.fulfilled, (state, action) => {
                state.completedOrdersCount = action.payload;
            })
            .addCase(getFullOrdersInfo.fulfilled, (state, action) => {
                state.fullOrdersInfo = action.payload;
            })
            .addCase(getDeliveryInformation.fulfilled, (state, action) => {
                state.deliveryInformation = action.payload;
            })
    }
})
export const { setOrderPlacingToFalse} = ordersSlice.actions;
export { orderProduct, getOrdersStatistics, getDeliveryMethodName, getPaymentMethodName, getOrdersStatisticsForLastWeek, getSalesFullStatistics, getSalesStatisticsForLastWeek, getBestSellingProducts, getTotalOrdersStatisticsForLastWeek, getCompletedOrdersCountPerLastWeek, getFullOrdersInfo, saveNewOrderStatus, getDeliveryInformation, updateDeliveryPrice, updateDeliveryTime, markAsPaid };
export default ordersSlice.reducer;