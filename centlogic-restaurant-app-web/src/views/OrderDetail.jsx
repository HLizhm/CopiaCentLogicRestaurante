import useHeaderEffect from "../hooks/useHeaderEffect"

import { Button, Chip, Link } from "@heroui/react";
import AppTable from "../components/AppTable";

import { orderData } from "../mock/orderData";
import { orderInfo } from "../mock/orderInfo";

import { getProductsColumns } from "../utils/getProductsColumns";
import { getProductsAction } from "../utils/getProductsAction";



import { useParams } from "react-router-dom";
import { buttonStyles } from "../ui/buttonStyles";
import { CirclePlus, Printer } from "lucide-react";


export default function OrderDetail() {
    const { orderId, tableId } = useParams();
    useHeaderEffect({
        title: `Detalles del pedido no. ${orderId} - Mesa no. ${tableId}`,
        description: "Lista de productos en el pedido seleccionado",
        isNested: true,
    })
    const columns = getProductsColumns();
    const actionsProduct = getProductsAction();
    return (
        <div className="flex flex-col p-6 max-w-7xl mx-auto">
            <div className="flex flex-row justify-between items-center">
                <div className="flex gap-x-2">
                    <Chip
                        className="bg-[#5D6363] text-white justify-center items-center font-medium p-2"
                        variant="solid" >
                        Mesero: {orderInfo.orderWaiter}
                    </Chip>
                    <Chip
                        className="bg-red-400 text-white justify-center items-center font-medium p-2"
                        variant="solid" >
                        Estado: {orderInfo.status}
                    </Chip>
                    <Chip
                        className="bg-[#5D6363] text-white justify-center items-center font-medium p-2"
                        variant="solid" >
                        Precio Total del Pedido: {orderInfo.totalPrice}
                    </Chip>
                </div>
                <div className="flex flex-row space-x-4 self-end">
                    <Button
                        startContent={<Printer />}
                        className={buttonStyles.base}
                    >
                        Imprimir cuenta
                    </Button>
                    <Link href={`/dashboard/take-order/table/${tableId}/order/${orderId}/add-products`}>
                        <Button
                            startContent={<CirclePlus />}
                            className={buttonStyles.base}
                        >
                            Agregar productos
                        </Button>
                    </Link>
                </div>
            </div>

            <AppTable
                emptyStateMessage="No hay órdenes activas en esta mesa."
                className="mt-6"
                arialLabel={`Tabla de pedidos de la mesa no. ${tableId}`}
                columns={columns}
                rows={orderData}
                actions={actionsProduct}
                showActions={true}
            />

        </div >
    )
}