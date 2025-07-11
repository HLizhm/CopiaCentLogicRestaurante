import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    id: null,
    name: null,
    email: null,
    role: null,
    restaurantId: null,
    isActive: null,
    createdAt: null,
}

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        saveProfile: (state, action) => {
            const { id, name, email, role, restaurantId, isActive, createdAt } = action.payload;
            state.id = id;
            state.name = name;
            state.email = email;
            state.role = role;
            state.restaurantId = restaurantId;
            state.isActive = isActive;
            state.createdAt = createdAt;
        },
        changePassword: (state, action) => {
            state.password = action.payload;
        },
    }
});

export const { saveProfile, changePassword } = userSlice.actions;
export default userSlice.reducer;