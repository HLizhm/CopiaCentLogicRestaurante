
import { DoorClosed, DoorOpenIcon, Printer } from "lucide-react";
import { addIcon } from "./../constants/icons";

export const getTableOrderActions = (tableId) => [
    {
        name: 'Reabrir mesa',
        value: 'reopenTable',
        icon: DoorOpenIcon,
        href: null
    },
    {
        name: 'Agregar pedido',
        value: 'addOrder',
        icon: addIcon,
        href: `/dashboard/take-order/table/${tableId}/add-order`
    },
    {
        name: 'Imprimir cuenta',
        value: 'printBill',
        icon: Printer,
        href: null
    },
    {
        name: 'Cerrar mesa',
        value: 'closeTable',
        icon: DoorClosed,
        href: null
    }
]
