import useHeaderEffect from "../hooks/useHeaderEffect"

export default function OrderHistory() {
    useHeaderEffect({
        title: "Historial de pedidos",
        description: "Ver y gestionar pedidos anteriores",
        isNested: false
    })
    return (
        <div className="flex flex-col p-6 max-w-7xl mx-auto">
            <h1 className="text-2xl font-bold mb-4">Historial de pedidos</h1>
            <p>Ver y gestionar pedidos anteriores</p>
        </div>
    )
}