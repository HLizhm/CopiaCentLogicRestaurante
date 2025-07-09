import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    profile: null,
    isLoading: false,
    isAuthenticated: false,
    token: null,
    error: null,
};

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        saveUserProfileStart: (state) => {
            state.isLoading = true;
            state.error = null;
        },

        saveUserProfileSuccess: (state, action, token) => {
            state.isLoading = false;
            state.isAuthenticated = true;
            state.profile = action.payload;
            state.token = token;
        },

        saveUserProfileFailure: (state, action, token) => {
            state.isLoading = false;
            state.isAuthenticated = true;
            state.error = action.payload;
            state.token = token;
        },

        resetUserProfile: (state, token) => {
            state.profile = null;
            state.error = null;
            state.isAuthenticated = false;
            state.isLoading = false;
            state.token = token;
        },
    }
});

export const { saveUserProfileStart, saveUserProfileSuccess, saveUserProfileFailure, resetUserProfile } = userSlice.actions;
export default userSlice.reducer;