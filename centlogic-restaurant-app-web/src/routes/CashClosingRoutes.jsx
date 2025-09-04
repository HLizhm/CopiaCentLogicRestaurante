import { Routes, Route } from "react-router-dom";
export default function CashClosingRoutes() {
    return (
        <Routes>
            <Route path="/" index element={<div>Template </div>} />
            <Route path="cash-reconciliation" element={<div>Template </div>} />
            <Route path="end-shift" element={<div>Template</div>} />
            <Route path="search-closing" element={<div>Template</div>} />
        </Routes>
    );
}
