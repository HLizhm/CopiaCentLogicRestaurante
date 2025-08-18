import {
    fetchOrders,  
} from '../services/orderService';
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const initialState = {
    orders: [],
    error: null,
    isLoading: false,
}

export const getOrders = createAsyncThunk(
    "orders/getOrders"
)