import { Route, Routes } from "react-router-dom";
import ActiveOrders from "../views/ActiveOrders";
import OrderDetail from "../views/OrderDetail";


export default function ActiveOrdersRoutes() {
    return (
        <Routes>
            <Route path="/" element={<ActiveOrders />} />
            <Route path="order/:tableId/overview/:orderId" element={<OrderDetail />} />
        </Routes>
    )
}