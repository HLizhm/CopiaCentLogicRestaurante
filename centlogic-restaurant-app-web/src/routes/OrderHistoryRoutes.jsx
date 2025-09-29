import { Route, Routes } from "react-router-dom";
import OrderHistory from "../views/OrderHistory";

export default function OrderHistoryRoutes() {
    return (
        <Routes>
            <Route path="/" element={<OrderHistory />} />
        </Routes>
    )
}