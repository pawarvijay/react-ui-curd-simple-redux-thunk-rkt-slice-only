import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    items: [],
    loading: false,
    error: null,
};

// Slice
const itemsSlice = createSlice({
    name: 'items',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        fetchItemsStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchItemsSuccess: (state, action) => {
            state.loading = false;
            state.items = action.payload;
            // not setting error here because after error notification is triggered,
            // it fires clearError which sets error to null
        },
        fetchItemsFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        createItemStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        createItemSuccess: (state, action) => {
            state.loading = false;
            state.items.push(action.payload);
            // not setting error here because after error notification is triggered,
            // it fires clearError which sets error to null
        },
        createItemFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        updateItemStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        updateItemSuccess: (state, action) => {
            state.loading = false;
            const index = state.items.findIndex(item => item.id === action.payload.id);
            if (index !== -1) {
                state.items[index] = action.payload;
            }
            // not setting error here because after error notification is triggered,
            // it fires clearError which sets error to null
        },
        updateItemFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        deleteItemStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        deleteItemSuccess: (state, action) => {
            state.loading = false;
            state.items = state.items.filter(item => item.id !== action.payload);
            // not setting error here because after error notification is triggered,
            // it fires clearError which sets error to null
        },
        deleteItemFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { clearError, fetchItemsStart, fetchItemsSuccess, fetchItemsFailure, createItemStart, createItemSuccess, createItemFailure, updateItemStart, updateItemSuccess, updateItemFailure, deleteItemStart, deleteItemSuccess, deleteItemFailure } = itemsSlice.actions;
export default itemsSlice.reducer;