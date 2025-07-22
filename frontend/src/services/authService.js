import axios from "axios";

const API_URL = "http://localhost:5000/api/v1/auth/";

export const fetchPost = async (path, credentials, thunkAPI) => {
  try {
    const response = await axios.post(API_URL+path, credentials);
    return response.data;
  } catch (error) {
    if (error.response.status === 401) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || 'Unauthorized')
    } else if (error.response.status === 400) {
      if (error.response.data.errors) {
        return thunkAPI.rejectWithValue(error.response.data.errors)
      } else {
        return thunkAPI.rejectWithValue(error.response?.data?.message)
      }
    }

    return thunkAPI.rejectWithValue('Network Error.')
  }
};
