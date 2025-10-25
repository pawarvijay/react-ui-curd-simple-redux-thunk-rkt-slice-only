import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    users: [],
    loading: false,
    error: null,
};

// Slice
const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        clearError: (state) => {
            state.error = null;
        },
        fetchUsersStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchUsersSuccess: (state, action) => {
            state.loading = false;
            state.users = action.payload;
            // not setting error here because after error notification is triggered,
            // it fires clearError which sets error to null
        },
        fetchUsersFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        createUserStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        createUserSuccess: (state, action) => {
            state.loading = false;
            state.users.push(action.payload);
            // not setting error here because after error notification is triggered,
            // it fires clearError which sets error to null
        },
        createUserFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        updateUserStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        updateUserSuccess: (state, action) => {
            state.loading = false;
            const index = state.users.findIndex(user => user.id === action.payload.id);
            if (index !== -1) {
                state.users[index] = action.payload;
            }
            // not setting error here because after error notification is triggered,
            // it fires clearError which sets error to null
        },
        updateUserFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
        deleteUserStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        deleteUserSuccess: (state, action) => {
            state.loading = false;
            state.users = state.users.filter(user => user.id !== action.payload);
            // not setting error here because after error notification is triggered,
            // it fires clearError which sets error to null
        },
        deleteUserFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        },
    },
});

export const { clearError, fetchUsersStart, fetchUsersSuccess, fetchUsersFailure, createUserStart, createUserSuccess, createUserFailure, updateUserStart, updateUserSuccess, updateUserFailure, deleteUserStart, deleteUserSuccess, deleteUserFailure } = usersSlice.actions;
export default usersSlice.reducer;