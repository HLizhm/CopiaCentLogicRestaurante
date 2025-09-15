import { DoorClosed, DoorOpenIcon, Printer } from "lucide-react";
import { addIcon } from "./icons";
import { tableInfo } from "../mock/tableInfo.js";


export const tableActions = [
    {
        name: 'Reabrir mesa',
        value: 'reopenTable',
        icon: DoorOpenIcon,
        href: null
    },
    {
        name: 'Agregar productos',
        value: 'addProducts',
        icon: addIcon,
        href: `table/${tableInfo.id}/add-products`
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