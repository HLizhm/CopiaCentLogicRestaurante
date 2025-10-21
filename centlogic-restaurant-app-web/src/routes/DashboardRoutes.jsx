import { Routes, Route } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import TakeOrderRoutes from "./TakeOrderRoutes";
import ActiveOrdersRoutes from "./ActiveOrdersRoutes";
import StaffRoutes from "./StaffRoutes";
import ManagerRoutes from "./ManagerRoutes";
import OrderHistoryRoutes from "./OrderHistoryRoutes";
import ProductsRoutes from "./ProductsRoutes";
import TipsRoutes from "./TipsRoutes";
import CashierRoutes from "./CashierRoutes";
import PaymentRoutes from "./PaymentRoutes";
import TicketHistoryRoutes from "./TicketHistoryRoutes";
export default function DashboardRoutes() {
    return (
        <Routes>
            <Route path="/" element={<DashboardLayout />}>
                <Route path="take-order/*" element={<TakeOrderRoutes />} />
                <Route path="active-orders/*" element={<ActiveOrdersRoutes />} />
                <Route path="tips-summary/*" element={<TipsRoutes />} />
                <Route path="order-history/*" element={<OrderHistoryRoutes />} />
                <Route path="cashier/*" element={<CashierRoutes/>} />
                <Route path="reports/*" element={<div>Reports</div>} />
                <Route path="manager/*" element={<ManagerRoutes />} />
                <Route path="products/*" element={<ProductsRoutes />} />
                <Route path="staff/*" element={<StaffRoutes />} />
                <Route path="payments-history/*" element={<PaymentRoutes />} />
                <Route path="tickets/*" element={<TicketHistoryRoutes />} />
                <Route path="subscriptions/*" element={<div>Subscriptions</div>} />
                <Route path="restaurant-settings/*" element={<div>Settings</div>} />
            </Route>
        </Routes>
    )
}