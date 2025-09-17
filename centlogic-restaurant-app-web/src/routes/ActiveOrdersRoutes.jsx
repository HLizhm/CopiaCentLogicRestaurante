import { Route, Routes } from "react-router-dom";
import ActiveOrders from "../views/ActiveOrders";

export default function ActiveOrdersRoutes() {
    return (
        <Routes>
            <Route path="/" element={<ActiveOrders />} />
        </Routes>
    )
}