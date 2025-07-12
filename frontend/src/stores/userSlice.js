import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    user: null,
    token: null,
    isAuthenticated: null,
    isLoading: null,
}

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        login: (state, action) => {
            state.user = action.payload.data;
            state.token = action.payload.token;
            state.isAuthenticated = true;
            state.isLoading = false;
        },
    }
});

export const { saveProfile, changePassword } = userSlice.actions;
export default userSlice.reducer;