import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_URL = 'http://localhost:5000/api/v1/auth/';

const initialState = {
    user: null, // Json
    token: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
    errorsList: null,
};

const fetchPOST = async (path, credentials, thunkAPI) => {
    // Simulate delay to show the Loading spinner
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
        const response = await fetch(API_URL+path, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(credentials),
        });

        const data = await response.json();

        if (!response.ok) {
            return thunkAPI.rejectWithValue({
                message: data.message || 'Request Failed',
                errors: data.errors?.map(error => error.msg)
            });
        }
        return data;
    } catch (error) {
        return thunkAPI.rejectWithValue(error.message || 'Network Failed')
    }
}

export const fetchLogin = createAsyncThunk('fetchLogin', async (credentials, thunkAPI) => {
    return await fetchPOST('login', credentials, thunkAPI);
})

export const fetchRegister = createAsyncThunk('fetchRegister', async (credentials, thunkAPI) => {
    return await fetchPOST('register', credentials, thunkAPI);
})

export const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        resetErrors(state) {
            state.error = null;
            state.errorsList = null;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(fetchLogin.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(fetchLogin.fulfilled, (state, action) => {
            state.error = null;
            state.errorsList = null;
            state.isAuthenticated = true;
            state.token = action.payload.data.token;
            state.user = action.payload.data.user;
            state.isLoading = false;
        });
        builder.addCase(fetchLogin.rejected, (state, action) => {
            state.isLoading = false;
            state.isAuthenticated = false;
            if (Array.isArray(action.payload.errors)) {
                state.errorsList = action.payload.errors;
                state.error = null;
            } else {
                state.error = action.payload.message;
                state.errorsList = null;
            }
        });

        builder.addCase(fetchRegister.pending, (state) => {
            state.isLoading = true;
        });
        builder.addCase(fetchRegister.fulfilled, (state, action) => {
            state.error = null;
            state.errorsList = null;
            state.isAuthenticated = true;
            state.token = action.payload.data.token;
            state.user = action.payload.data.user;
            state.isLoading = false;
        });
        builder.addCase(fetchRegister.rejected, (state, action) => {
            state.isLoading = false;
            state.isAuthenticated = false;
            if (Array.isArray(action.payload.errors)) {
                state.errorsList = action.payload.errors;
                state.error = null;
            } else {
                state.error = action.payload.message;
                state.errorsList = null;
            }
        });
    }
});

export const { resetErrors } = userSlice.actions;
export default userSlice.reducer;
