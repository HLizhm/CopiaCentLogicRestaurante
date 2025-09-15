import useHeaderEffect from "../hooks/useHeaderEffect"
import { useParams } from "react-router-dom";

export default function OrderDetail() {
    const {orderId, tableId} = useParams();
    useHeaderEffect({
        title: `Detalles del pedido no. ${orderId} - Mesa no. ${tableId}`,
        description: "Detalles sobre el pedido",
        isNested: true,
    })
    return(
        <div className="flex flex-col p-6 max-w-7xl mx-auto">
        <h1>Detalles del pedido</h1>
        </div>
    )
}