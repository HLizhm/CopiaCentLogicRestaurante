import { fetchPost } from "../services/authService.js";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const login = createAsyncThunk('fetchLogin', async (credentials, thunkAPI) => {
    return await fetchPost('login', credentials, thunkAPI);
})

export const register = createAsyncThunk('fetchRegister', async (credentials, thunkAPI) => {
    // Usar el nuevo endpoint de registro completo para propietarios
    return await fetchPost('register-owner', credentials, thunkAPI);
})