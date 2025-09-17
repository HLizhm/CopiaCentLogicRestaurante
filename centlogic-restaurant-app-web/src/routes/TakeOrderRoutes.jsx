import { Route, Routes } from "react-router-dom"
import TableOrdersSummary from "../views/TableOrdersSummary"
import TakeOrder from "../views/TakeOrder"
import PickUpOrder from "../views/PickUpOrder"
import CustomOrder from "../views/CustomOrder"
import AddOrder from "../views/AddOrder"
import OrderDetail from "../views/OrderDetail"

export default function TakeOrderRoutes() {
    return (
        <Routes>
            <Route path="/" element={<TakeOrder />} />
            <Route path="pick-up-order" element={<PickUpOrder />} />
            <Route path="custom-order" element={<CustomOrder />} />
            <Route path="table/:tableId" element={<TableOrdersSummary />} />
            <Route path="table/:tableId/add-order" element={<AddOrder />} />
            <Route path="table/:tableId/edit/:orderId" element={<OrderDetail />} /> {/* Ruta para editar un pedido específico, cambiar al momento de consumir el API */}
        </Routes>
    )
}