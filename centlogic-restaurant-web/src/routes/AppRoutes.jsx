import { Navigate, Routes, Route } from "react-router-dom";

/* Routes */
import AuthRoutes from "./AuthRoutes";
import ErrorRoutes from "./ErrorRoutes";
import Menu from "../views/menu/Menu";
import Plans from "../views/plans/Plans";
import Debug from "../views/Debug";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/auth/login" replace />} />
            <Route path="menu" element={<Menu />} />
            <Route path="plans" element={<Plans />} />
            <Route path="auth/*" element={<AuthRoutes />} />
            <Route path="errors/*" element={<ErrorRoutes />} />
            <Route path="debug" element={<Debug />} />
        </Routes>
    );
}
