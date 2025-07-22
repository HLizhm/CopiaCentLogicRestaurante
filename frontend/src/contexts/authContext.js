import { createSlice } from '@reduxjs/toolkit';
import { login, register } from '../hooks/useAuth.js';

const initialState = {
    user: null, // Json
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        loadUser(state) {
            state.user = JSON.parse(localStorage.getItem('user')) || null;
            state.token = localStorage.getItem('token') || null;
            state.isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
        },
        logout(state) {
            state.user = null;
            state.error = null;
            state.isAuthenticated = false;
            state.isLoading = false;
            state.token = null;
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            localStorage.removeItem('isAuthenticated');
        },
        clearErrors(state) {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        const handlePending = (state) => { state.isLoading = true; }
        const handleFulfilled = (state, action) => {
            state.user = action.payload.data.user;
            state.token = action.payload.data.token;
            state.isLoading = false;
            state.isAuthenticated = true;
            state.error = null;
            localStorage.setItem('token', action.payload.data?.token);
            localStorage.setItem('user', JSON.stringify(action.payload.data?.user));
            localStorage.setItem('isAuthenticated', true);
        }
        const handleRejected = (state, action) => {
            state.isLoading = false;
            state.isAuthenticated = false;
            localStorage.setItem('isAuthenticated', false);
            if (Array.isArray(action.payload)) {
                state.error = action.payload.map(error => error.msg);
            } else {
                state.error = action.payload || 'Error during the process';
            }
        }

        builder
            .addCase(login.pending, handlePending)
            .addCase(login.fulfilled, handleFulfilled)
            .addCase(login.rejected, handleRejected)
            .addCase(register.pending, handlePending)
            .addCase(register.fulfilled, handleFulfilled)
            .addCase(register.rejected, handleRejected)
    }
});

export const { loadUser, logout, clearErrors } = authSlice.actions;
export default authSlice.reducer;
