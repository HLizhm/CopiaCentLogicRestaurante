import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'http://localhost:5000/api/v1/auth/';

const initialState = {
    user: null, // Json
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
};

export const fetchLogin = createAsyncThunk('fetchLogin', async (credentials, thunkAPI) => {

    // Simulate delay to show the Loading spinner
    await new Promise(resolve => setTimeout(resolve, 1000));

    const response = await fetch(`${API_URL}login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
    });

    const data = await response.json();

    if (!response.ok) {
        return thunkAPI.rejectWithValue(data || 'Login failed');
    }

    return data;
})

export const fetchRegister = createAsyncThunk('fetchRegister', async (credentials, thunkAPI) => {

    // Simulate delay to show the Loading spinner
    await new Promise(resolve => setTimeout(resolve, 1000));

    const response = await fetch(`${API_URL}register`, 
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(credentials),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        return thunkAPI.rejectWithValue(data || 'Register failed');
    }

    return data;
})

export const userSlice = createSlice({
    name: 'user',
    initialState,
    extraReducers: (builder) => {
        builder.addCase(fetchLogin.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(fetchLogin.fulfilled, (state, action) => {
            state.isAuthenticated = true;
            state.token = action.payload.data.token;
            state.user = action.payload.data.user;
            state.isLoading = false;
        });
        builder.addCase(fetchLogin.rejected, (state, action) => {
            state.isLoading = false;
            state.isAuthenticated = false;
            state.error = action.payload.message;
        });

        builder.addCase(fetchRegister.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(fetchRegister.fulfilled, (state, action) => {
            state.isAuthenticated = true;
            state.token = action.payload.data.token;
            state.user = action.payload.data.user;
            state.isLoading = false;
        });
        builder.addCase(fetchRegister.rejected, (state, action) => {
            state.isLoading = false;
            state.isAuthenticated = false;
            state.error = action.payload.message;
        });
    }
});

export default userSlice.reducer;
