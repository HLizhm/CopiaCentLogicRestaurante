import { Route, Routes } from "react-router-dom";
import Products from "../views/Products";

export default function ProductsRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Products />} />
        </Routes>
    )
}
