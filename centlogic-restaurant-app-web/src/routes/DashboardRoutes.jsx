import { Routes, Route } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";
import TakeOrderRoutes from "./TakeOrderRoutes";
import ActiveOrders from "./ActiveOrdersRoutes";

export default function DashboardRoutes() {
    return (
        <Routes>
            <Route path="/" element={<DashboardLayout />}>
                <Route path="take-order/*" element={<TakeOrderRoutes />} />
                <Route path="active-orders" element={<ActiveOrders />} />






                <Route path="menu" index element={<div>Menu</div>} />
                <Route path="active-orders" element={<div>Active Orders</div>} />
                <Route path="closing-report" element={<div>Closing Report</div>} />
                <Route path="order-history" element={<div>Order History</div>} />
                <Route path="staff" element={<div>Staff</div>} />
                <Route path="tips-summary" element={<div>Tips Summary</div>} />
                <Route path="cash-open" element={<div>Cash Open</div>} />

                <Route path="cash-closing/*" element={<div>Cash Closing</div>} />
                <Route path="products/*" element={<div>Products</div>} />
                <Route path="manager/*" element={<div>Manager</div>} />
                <Route path="reports/*" element={<div>Reports</div>} />
                <Route path="tables/*" element={<div>Tables</div>} />

                <Route path="debug" element={<div>Debug</div>} />
            </Route>
        </Routes>
    )
}