import { Card, CardFooter, Button, Link } from "@heroui/react";
import { ticketIcon } from "../../constants/icons";

import ItemWithTooltip from "../ItemWithTooltip";

import { buttonStyles } from "../../ui/buttonStyles";

import { getTableStatus } from "../../utils/getTableStatus";
import CardTableHeader from "./CardTableHeader";
import CardTableBody from "./CardTableBody";

export default function CardTable({ table }) {
    const statusConfig = getTableStatus(table.status);


    return (
        <Card
            isBlurred
            key={table.id}
            className="bg-white transition-all hover:shadow-md cursor-pointer"
        >
            <CardTableHeader
                tableNumber={table.tableNumber}
                tableStatus={table.status}
                chipColor={statusConfig.chipColor}
                icon={statusConfig.icon}
            />
            <CardTableBody
                waiterName={table.assignedtoWaiter?.name}
                timeElapsed={11234}
                totalAmount={1233}
                status={table.status}
            />


            <CardFooter className="pt-2 pb-4 justify-end">

                {table.status === "Ocupada" && (
                    <ItemWithTooltip
                        tooltipContent="Obtener ticket"
                        placement="bottom"
                        size="md"
                        isIconOnly
                        className={`mr-2 ${buttonStyles.base}`}
                        icon={ticketIcon}
                    />
                )}

                {table.status === "Ocupada" && (
                    <Link href={`/dashboard/take-order/table/${table.id}`}>
                        <Button
                            color="primary"
                            variant="flat"
                            size="md"
                            className="font-medium bg-[#5D6363] text-[#FFFFFF]"
                        >
                            Ver detalle
                        </Button>
                    </Link>
                )}
                {table.status === "Disponible" && (
                    <Button
                        variant="solid"
                        size="md"
                        className="font-medium bg-[#5D6363] text-[#FFFFFF]"
                    >
                        Asignar mesero
                    </Button>
                )}
                {table.status === "No disponible" && (
                    <Button
                        color="default"
                        variant="solid"
                        size="md"
                        className="font-medium bg-[#5D6363] text-[#FFFFFF]"
                    >
                        Desbloquear
                    </Button>
                )}
            </CardFooter>
        </Card>
    );
}
