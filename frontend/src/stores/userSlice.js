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

        saveUserProfileSuccess: (state, action) => {
            state.isLoading = false;
            state.isAuthenticated = true;
            state.profile = action.payload.profile;
            state.token = action.payload.token;
        },

        saveUserProfileFailure: (state, action) => {
            state.isLoading = false;
            state.error = action.payload;
        },

        resetUserProfile: (state) => {
            state.profile = null;
            state.error = null;
            state.isAuthenticated = false;
            state.isLoading = false;
        },
    }
});

export const { saveUserProfileStart, saveUserProfileSuccess, saveUserProfileFailure, resetUserProfile } = userSlice.actions;
export default userSlice.reducer;