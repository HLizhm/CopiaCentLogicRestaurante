import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../contexts/authContext.js";
import dashboardReducer from "./dashboardStore";
import tablesReducer from "./tablesStore";

const store = configureStore({
    reducer: {
        auth: authReducer,
        dashboard: dashboardReducer,
        tables: tablesReducer,
    },
});

export default store;