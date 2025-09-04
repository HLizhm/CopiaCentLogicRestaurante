import { Navigate, Routes, Route } from "react-router-dom";
import Login from "../views/Login";
import Register from "../views/Register";
import AuthLayout from "../layouts/AuthLayout";

export default function AuthRoutes() {
  return (
    <Routes>
      <Route path="/" element={<AuthLayout />}>
        <Route index element={<Navigate to="login" />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
      </Route>
      <Route path="*" element={<Navigate to="login" />} />
    </Routes>
  );
}
