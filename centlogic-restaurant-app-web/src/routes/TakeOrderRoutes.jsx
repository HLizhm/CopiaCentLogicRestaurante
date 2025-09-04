import { Route, Routes } from "react-router-dom"
import TakeOrder from "../views/TakeOrder"
import PickUpOrder from "../views/PickUpOrder"
export default function TakeOrderRoutes() {
    return (
        <Routes>
            <Route path="/" element={<TakeOrder />} />
            <Route path="pick-up-order" element={<PickUpOrder />} />
        </Routes>
    )
}