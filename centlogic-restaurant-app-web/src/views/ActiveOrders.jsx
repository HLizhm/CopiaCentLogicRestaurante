import useHeaderEffect from "../hooks/useHeaderEffect"

export default function ActiveOrders() {
    useHeaderEffect({
        title: "Órdenes activas",
        description: "Lista de órdenes activas",
        isNested: false
    })
    return (
        <div>ActiveOrders</div>
    )
}