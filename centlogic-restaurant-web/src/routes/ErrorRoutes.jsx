import { Routes, Route } from "react-router-dom";
import NotFound from "../views/errors/NotFound";
import Forbidden from "../views/errors/Forbidden";
import InternalServer from "../views/errors/InternalServer";
export default function ErrorRoutes() {
    return (
        <Routes>
            <Route path="/not-found" element={<NotFound />} />
            <Route path="/forbidden" element={<Forbidden />} />
            <Route path="/internal-server-error" element={<InternalServer />} />
        </Routes>
    );
}