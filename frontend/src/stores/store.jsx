import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./authContext";

const store = configureStore({
    reducer: {
        user: userReducer,
    },
});

export default store;