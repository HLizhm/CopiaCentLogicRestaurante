import { Routes, Route } from "react-router-dom";
import ManagerActions from "../views/ManagerActions";

export default function ManagerRoutes() {
    return (
        <Routes>
            <Route path="/" element={<ManagerActions />} />
        </Routes>
    )
}