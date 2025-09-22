import { buttonStyles } from "../ui/buttonStyles";
import { Edit2, Trash } from "lucide-react";

export const getTableWaiterActions = () => [
    {
        key: 'editWaiter',
        tooltipContent: 'Editar mesero',
        className: buttonStyles.base,
        isIconOnly: true,
        size: 'sm',
        icon: Edit2
    },
    {
        key: 'deleteWaiter',
        tooltipContent: 'Eliminar mesero',
        className: buttonStyles.base,
        isIconOnly: true,
        size: 'sm',
        icon: Trash
    }
]