import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../contexts/authContext.js";

const store = configureStore({
    reducer: {
        auth: authReducer,
    },
});

export default store;