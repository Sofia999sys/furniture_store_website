import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./features/authSlice"
import productReducer from "./features/productSlice"
import applicationsReducer from "./features/applicationsSlice";
import articlesReducer from "./features/articlesSlice";
import contactReducer from "./features/contactSlice"
import uiReducer from "./features/uiSlice";
import ordersReducer from "./features/ordersSlice"
import customersReducer from "./features/customersSlice"

const store = configureStore({
    reducer: {
        auth: authReducer,
        products : productReducer,
        applications: applicationsReducer, 
        articles: articlesReducer,
        contact: contactReducer,
        orders: ordersReducer,
        ui: uiReducer,
        customers: customersReducer
    }
})

export default store;