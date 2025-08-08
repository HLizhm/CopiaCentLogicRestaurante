import {
  fetchTablesData,
  fetchUpdateTableStatus,
  fetchCreateTable,
} from "../services/tablesService";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  tables: [],
  error: null,
  isLoading: false,
};

export const fetchTables = createAsyncThunk(
  "tables/fetchTables",
  async ({ token, filter = {} }, thunkAPI) => {
    try {
      const response = await fetchTablesData(token, filter);
      return response.data.tables;
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);
export const updateTableStatus = createAsyncThunk(
  "tables/fetchUpdateTableStatus",
  async ({ token, tableId, newData }, thunkAPI) => {
    try {
      const response = await fetchUpdateTableStatus(token, tableId, newData);
      return response.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);
export const createTable = createAsyncThunk(
  "tables/createTable",
  async ({ token, body }, thunkAPI) => {
    try {
      const response = await fetchCreateTable(token, body);
      return response.data.table;
    } catch (error) {
      return thunkAPI.rejectWithValue(error);
    }
  }
);

const handleRejected = (state, action) => {
  state.isLoading = false;
  state.error = action.payload;
};
const handlePending = (state) => {
  state.isLoading = true;
  state.error = null;
};

const tablesSlice = createSlice({
  name: "tables",
  initialState,
  reducers: {
    clearTablesData: (state) => {
      state.tables = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTables.pending, handlePending)
      .addCase(fetchTables.fulfilled, (state, action) => {
        state.tables = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(fetchTables.rejected, handleRejected)
      .addCase(updateTableStatus.pending, handlePending)
      .addCase(updateTableStatus.fulfilled, (state, action) => {
        const updatedTable = action.payload.table;
        const index = state.tables.findIndex((t) => t._id === updatedTable._id)
        if (index !== -1) {
          state.tables[index] = updatedTable;
        }
        state.isLoading = false;
        state.error = null;
      })
      .addCase(updateTableStatus.rejected, handleRejected)
      .addCase(createTable.pending, handlePending)
      .addCase(createTable.fulfilled, (state, action) => {
        state.tables.push(action.payload);
        state.isLoading = false;
        state.error = null;
      })
      .addCase(createTable.rejected, handleRejected)
  },
});

export const { clearTablesData } = tablesSlice.actions;
export default tablesSlice.reducer;
