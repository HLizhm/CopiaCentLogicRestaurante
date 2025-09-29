import { Routes, Route } from "react-router-dom";
import ManagerActions from "../views/ManagerActions";
import BillOverview from "../views/BillOverview";

export default function ManagerRoutes() {
    return (
        <Routes>
            <Route path="/" element={<ManagerActions />} />
            <Route path="/bill-overview/:billId" element={<BillOverview />} />
        </Routes>
    )
}