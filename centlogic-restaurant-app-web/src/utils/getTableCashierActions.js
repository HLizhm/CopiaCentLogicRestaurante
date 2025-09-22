import { buttonStyles } from "../ui/buttonStyles";
import { Edit2, Trash } from "lucide-react";
export const getTableCashierActions = () => [
    {
        key: 'editCashier',
        tooltipContent: 'Editar cajero',
        className: buttonStyles.base,
        isIconOnly: true,
        size: 'sm',
        icon: Edit2
    },
    {
        key: 'deleteCashier',
        tooltipContent: 'Eliminar cajero',
        className: buttonStyles.base,
        isIconOnly: true,
        size: 'sm',
        icon: Trash
    }
]