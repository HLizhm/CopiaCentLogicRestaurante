import { Route, Routes } from "react-router-dom";
import TipsSummary from "../views/TipsSummary";

export default function TipsRoutes() {
    return (
        <Routes>
            <Route path="/" element={<TipsSummary />} />
        </Routes>
    )
}