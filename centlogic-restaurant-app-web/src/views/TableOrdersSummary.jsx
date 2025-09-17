import { Button, Chip, Link } from "@heroui/react";
import AppTable from "../components/AppTable.jsx";
import { buttonStyles } from "../ui/buttonStyles.js";

import { tableInfo } from "../mock/tableInfo.js";
import { getTableOrderActions } from "../utils/getTableActions.js";
import { getTableOrderColumns } from "../utils/getTableOrderColumns.js";
import { getOrderActions } from "../utils/getOrderActions.js";
import { tableOrderData } from "../mock/tableOrderData.js";

import useHeaderEffect from "../hooks/useHeaderEffect.js";

import { OctagonMinus, Table2Icon, User } from "lucide-react";
import { useNavigate } from "react-router-dom";


export default function TableOrdersSummary() {
    
    useHeaderEffect({
        title: `Lista de pedidos de la mesa no. ${tableInfo.id}`,
        description: `Detalles sobre los pedidos de la mesa no. ${tableInfo.id}`,
        isNested: true,
    });

    const tableActions = getTableOrderActions(tableInfo.id);
    const tableOrderColumns = getTableOrderColumns();
    const navigate = useNavigate();
    const orderActions = getOrderActions(tableInfo.id, null, navigate);

    return (
        <div className="flex flex-col p-6 max-w-7xl mx-auto">
            <div className="flex flex-row justify-between items-center">
                <div className="flex gap-x-2">
                    <Chip className="bg-[#5D6363] text-white justify-center items-center font-medium p-2" variant="solid" startContent={<User className="size-4" />}>
                        Mesero: {tableInfo.waiterAssigned}
                    </Chip>
                    <Chip className="bg-[#5D6363] text-white justify-center items-center font-medium p-2" variant="solid" startContent={<Table2Icon className="size-4" />}>
                        Pedido No: 1
                    </Chip>
                    <Chip className="bg-red-400 text-white justify-center items-center font-medium p-2" variant="solid" startContent={<OctagonMinus className="size-4" />}>
                        Estado: {tableInfo.status}
                    </Chip>
                </div>
                <div className="flex flex-row space-x-4 self-end">
                    {tableActions.map((action) => (
                        <Link key={action.value} href={action.href}>
                            <Button className={buttonStyles.base}>
                                {action.icon && <action.icon />}
                                {action.name}
                            </Button>
                        </Link>
                    ))}
                </div>
            </div>
            <AppTable
                emptyStateMessage="No hay órdenes activas en esta mesa."
                className="mt-6"
                arialLabel={`Tabla de pedidos de la mesa no. ${tableInfo.id}`}
                columns={tableOrderColumns}
                rows={tableOrderData}
                actions={orderActions}
                showActions={true} // Mostrar la columna de acciones
            />

        </div>
    )
}