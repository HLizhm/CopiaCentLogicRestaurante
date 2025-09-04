import { Route, Routes } from "react-router-dom"
export default function ManagerRoutes() {
    return (
        <Routes>
            <Route path="/" index element={<div>Manager</div>} />
                <Route path="associated-emails" element={<div>Associated Emails</div>} />
                <Route path="incomes-expenses" element={<div>Incomes & Expenses</div>} />
                <Route path="invoices" element={<div>Invoices</div>} />
                <Route path="manager-menu" element={<div>Manager Menu</div>} />
                <Route path="payment-methods" element={<div>Payment Methods</div>} />
        
        </Routes>
    )
}