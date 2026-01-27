import { createSlice } from "@reduxjs/toolkit"

const uiSlice = createSlice({
    name: "ui",
    initialState: {
        isOpenDeleteModal: false,
        isOpenOrderModal: false,
        isOpenProductEditModal: false,
        isOpenPaymentForm: false,
        isOpenConfirmPaymentModal: false,
    },
    reducers: {
        openConfirmDeleteModal: (state) => {
            state.isOpenDeleteModal = true;
        },
        closeConfirmDeleteModal: (state) => {
            state.isOpenDeleteModal = false;
        },
        openProductEditModal: (state) => {
            state.isOpenProductEditModal = true;
        },
        closeProductEditModal: (state) => {
            state.isOpenProductEditModal = false;
        },
        openOrderModal: (state) => {
            state.isOpenOrderModal = true;
        },
        closeOrderModal: (state) => {
            state.isOpenOrderModal = false;
        },
        openPaymentForm: (state) => {
            state.isOpenPaymentForm = true;
        },
        closePaymentForm: (state) => {
            state.isOpenPaymentForm = false;
        },
        openConfirmPaymentModal: (state) => {
            state.isOpenConfirmPaymentModal = true
        },
        closeConfirmPaymentModal: (state) => {
            state.isOpenConfirmPaymentModal = false;
        }

        
    }
})
export const { openConfirmDeleteModal, closeConfirmDeleteModal, openProductEditModal, closeProductEditModal, openOrderModal, closeOrderModal, openPaymentForm, closePaymentForm, openConfirmPaymentModal, closeConfirmPaymentModal} = uiSlice.actions;
export default uiSlice.reducer;