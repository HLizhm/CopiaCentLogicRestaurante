import { Routes, Route } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import TakeOrderRoutes from "./TakeOrderRoutes";
import ActiveOrdersRoutes from "./ActiveOrdersRoutes";
import StaffRoutes from "./StaffRoutes";
import ManagerRoutes from "./ManagerRoutes";
import OrderHistoryRoutes from "./OrderHistoryRoutes";
import ProductsRoutes from "./ProductsRoutes";
import TipsRoutes from "./TipsRoutes";

export default function DashboardRoutes() {
    return (
        <Routes>
            <Route path="/" element={<DashboardLayout />}>
                <Route path="take-order/*" element={<TakeOrderRoutes />} />
                <Route path="active-orders/*" element={<ActiveOrdersRoutes />} />
                <Route path="staff/*" element={<StaffRoutes />} />
                <Route path="manager/*" element={<ManagerRoutes />} />
                <Route path="order-history/*" element={<OrderHistoryRoutes />} />
                <Route path="products/*" element={<ProductsRoutes />} />
                <Route path="tips-summary/*" element={<TipsRoutes />} />






                <Route path="menu" index element={<div>Menu</div>} />
                <Route path="closing-report" element={<div>Closing Report</div>} />
                <Route path="cash-open" element={<div>Cash Open</div>} />
                <Route path="cash-closing/*" element={<div>Cash Closing</div>} />
                <Route path="reports/*" element={<div>Reports</div>} />
            </Route>
        </Routes>
    )
}