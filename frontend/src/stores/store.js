import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../contexts/authContext.js";
import dashboardReducer from "./dashboardStore";

const store = configureStore({
    reducer: {
        auth: authReducer,
        dashboard: dashboardReducer,
    },
});

export default store;