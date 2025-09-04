import { Routes, Route } from "react-router-dom";
export default function ReportsRoutes() {
    return(
        <Routes>
            <Route path="/" index element={<div>Reports Menu</div>} />
            <Route path="analytics" element={<div>Sales Report</div>} />
            <Route path="product-inventory" element={<div>Inventory Report</div>} />
            <Route path="top-selling-products" element={<div>Top Selling Products Report</div>} />
            <Route path="withdrawals-deposits" element={<div>Withdrawals & Deposits Report</div>} />
        </Routes>
    )
}