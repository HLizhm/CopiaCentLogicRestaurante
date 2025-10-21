import { Route, Routes } from "react-router-dom";
import TicketHistory from "../views/TicketHistory";


export default function TicketHistoryRoutes() {
    return (
        <Routes>
            <Route path="/" element={   <TicketHistory/>} />
            <Route path="/payments/new" element={<h5 hola />} />
            <Route path="/payments/:id" element={<h5 hola />} />
            <Route path="/payments/:id/edit" element={<h5 hola />} />

            
        </Routes>
    );
}