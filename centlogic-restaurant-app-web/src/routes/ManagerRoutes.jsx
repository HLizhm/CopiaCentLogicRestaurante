import { Routes, Route } from "react-router-dom";
import ManagerManagement from "../views/ManagerManagement";

export default function ManagerRoutes() {
    return (
        <Routes>
            <Route path="/" element={<ManagerManagement />} />
        </Routes>
    )
}