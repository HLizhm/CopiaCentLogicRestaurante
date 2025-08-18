import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../contexts/authContext.js";
import dashboardReducer from "./dashboardStore";
import tablesReducer from "./tablesStore";
import menuReducer from "./menuStore";

const store = configureStore({
    reducer: {
        auth: authReducer,
        dashboard: dashboardReducer,
        tables: tablesReducer,
        menu: menuReducer,
    },
});

export default store;