import { Route, Routes } from "react-router-dom";
import Payments from "../views/Payment";


    
export default function PaymentRoutes() {
    return (
        <Routes>
            <Route path="/" element={   <Payments/>} />
            <Route path="/payments/new" element={<h5 hola />} />
            <Route path="/payments/:id" element={<h5 hola />} />
            <Route path="/payments/:id/edit" element={<h5 hola />} />

            
        </Routes>
    );
}