import { Routes, Route } from "react-router-dom";

export default function TablesRoutes() {
    return(
        <Routes>
            <Route path="/" index element={<div>Tables Menu</div>} />
            <Route path="table-summary" element={<div>Table Summary</div>} />
            <Route path="tables-list" element={<div>Tables List</div>} />
        </Routes>
    )
}