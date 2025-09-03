import { Navigate, Routes, Route } from "react-router-dom";

/* Routes */
import AuthRoutes from "./AuthRoutes";
import ErrorRoutes from "./ErrorRoutes";
import Menu from "../views/menu/Menu";
import MenuManagement from "../views/menu/MenuManagement";
import MenuItemForm from "../views/menu/MenuItemForm";
import OrderTaking from "../views/orders/OrderTaking";
import ActiveOrders from "../views/orders/ActiveOrders";
import TableManagement from "../views/table-management/TableManagement";
import Plans from "../views/plans/Plans";
import Debug from "../views/Debug";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/auth/login" replace />} />
            <Route path="menu" element={
                <ProtectedRoute>
                    <Menu />
                </ProtectedRoute>
            } />
            <Route path="menu-management" element={
                <ProtectedRoute>
                    <MenuManagement />
                </ProtectedRoute>
            } />
            <Route path="menu-management/new" element={
                <ProtectedRoute allowedRoles={["gerente", "owner"]}>
                    <MenuItemForm />
                </ProtectedRoute>
            } />
            <Route path="menu-management/edit/:id" element={
                <ProtectedRoute allowedRoles={["gerente", "owner"]}>
                    <MenuItemForm />
                </ProtectedRoute>
            } />
            <Route path="order-taking" element={
                <ProtectedRoute>
                    <OrderTaking />
                </ProtectedRoute>
            } />
            <Route path="active-orders" element={
                <ProtectedRoute>
                    <ActiveOrders />
                </ProtectedRoute>
            } />
            <Route path="orders" element={
                <ProtectedRoute>
                    <ActiveOrders />
                </ProtectedRoute>
            } />
            <Route path="table-management" element={
                <ProtectedRoute allowedRoles={["owner", "gerente", "mesero"]}>
                    <TableManagement />
                </ProtectedRoute>
            } />
            <Route path="plans" element={
                <ProtectedRoute>
                    <Plans />
                </ProtectedRoute>
            } />
            <Route path="auth/*" element={<AuthRoutes />} />
            <Route path="errors/*" element={<ErrorRoutes />} />
            <Route path="debug" element={<Debug />} />
        </Routes>
    );
}
