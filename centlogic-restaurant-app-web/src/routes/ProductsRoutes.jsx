import { Routes, Route } from "react-router-dom";
export default function ProductsRoutes() {
    return (
        <Routes>
            <Route path="/" index element={<div>Products Menu</div>} />
            <Route path="product-list" element={<div>Product List</div>} />
            <Route path="product-details" element={<div>Product Details</div>} />
            <Route path="add-product" element={<div>Add Product</div>} />
        </Routes>
    );
}
