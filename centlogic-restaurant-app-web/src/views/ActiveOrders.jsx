import OrderCard from "../components/order-card/OrderCard"
import useHeaderEffect from "../hooks/useHeaderEffect"
import { listOrders } from "../mock/listOrders"

export default function ActiveOrders() {
    useHeaderEffect({
        title: "Órdenes activas",
        description: "Lista de órdenes activas",
        isNested: false
    })
    return (
        <div className="flex flex-col p-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-3 gap-4 mb-6">
                {listOrders.map(order => (
                    <OrderCard order={order} key={order.id} />
                ))}
            </div>
        </div>
    )
}