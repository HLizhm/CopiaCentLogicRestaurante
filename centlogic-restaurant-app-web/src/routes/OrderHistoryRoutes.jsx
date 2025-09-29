import { Route, Routes } from "react-router-dom";
import OrderHistory from "../views/OrderHistory";
import OrderDetail from "../views/OrderDetail";
import BillOverview from "../views/BillOverview";

export default function OrderHistoryRoutes() {
    return (
        <Routes>
            <Route path="/" element={<OrderHistory />} />
            <Route path="/:orderId" element={<OrderDetail />} />
            <Route path="/invoice/:billId" element={<BillOverview />} />
        </Routes>
    )
}