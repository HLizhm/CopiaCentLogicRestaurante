import { Navigate, Routes, Route } from "react-router-dom";
import Login from "../views/auth/login/Login";
import Register from "../views/auth/register/Register";

export default function AuthRoutes() {
  return (
    <Routes>
      <Route index element={<Navigate to="login" replace />} />
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />
      <Route path="*" element={<Navigate to="login" replace />} />
    </Routes>
  );
}
