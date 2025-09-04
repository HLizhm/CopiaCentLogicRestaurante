import { Navigate, Routes, Route } from "react-router-dom";

/* Routes */
import AuthRoutes from "./AuthRoutes";
import ErrorRoutes from "./ErrorRoutes";
import Plans from "../views/Plans";
import Debug from "../views/Debug";
import DashboardRoutes from "./DashboardRoutes";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/auth/login" replace />} />
            <Route path="plans" element={<Plans />} />
            <Route path="auth/*" element={<AuthRoutes />} />
            <Route path="dashboard/*" element={<DashboardRoutes />} />
            <Route path="errors/*" element={<ErrorRoutes />} />
            <Route path="debug" element={<Debug />} />
        </Routes>
    );
}
