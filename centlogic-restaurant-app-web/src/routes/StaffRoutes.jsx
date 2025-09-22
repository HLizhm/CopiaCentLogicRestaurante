import { Route, Routes } from "react-router-dom";
import StaffManagement from "../views/StaffManagement";

export default function StaffRoutes() {
    return (
        <Routes>
            <Route path="/" element={<StaffManagement />} />
        </Routes>
    )
}