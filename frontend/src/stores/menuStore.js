import {
    fetchMenuCategories,
    fetchMenuItems,
} from '../services/menuService';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
    menuItems: [],
    menuCategories: [],
    error: null,
    isLoading: false,
}

export const getMenuCategories = createAsyncThunk(
    "menu/getMenuCategories",
    async ({token}, thunkAPI) => {
        try {
            const response = await fetchMenuCategories(token);
            return response.data.categories;
        } catch (error) {
            return thunkAPI.rejectWithValue(error);
        }
    }
)

export const getMenuItems = createAsyncThunk(
    "menu/getMenuItems",
    async ({token, filters={}}, thunkAPI) => {
        try {
            const response = await fetchMenuItems(token, filters);
            return response.data.menuItems;
        } catch (error) {
            return thunkAPI.rejectWithValue(error);
        }
    }
)

const handlePending = (state) => {
    state.isLoading = true;
    state.error = null;
}
const handleRejected = (state, action) => {
    state.isLoading = false;
    state.error = action.payload;
}

const menuSlice = createSlice({
    name: "menu",
    initialState,
    reducers: {
        clearMenuData: (state) => {
            state.menuCategories = [];
            state.menuItems = [];
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getMenuCategories.pending, handlePending)
            .addCase(getMenuCategories.fulfilled, (state, action) => {
                state.menuCategories = action.payload;
                state.isLoading = false;
                state.error = null;
            })
            .addCase(getMenuCategories.rejected, handleRejected)
            .addCase(getMenuItems.pending, handlePending)
            .addCase(getMenuItems.fulfilled, (state, action) => {
                state.menuItems = action.payload;
                state.error = null;
                state.isLoading = false;
            })
            .addCase(getMenuItems.rejected, handleRejected)
    }
})

export const { clearMenuData } = menuSlice.actions;
export default menuSlice.reducer;