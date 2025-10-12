import { Edit, Trash, View } from "lucide-react"
import { buttonStyles } from "../ui/buttonStyles"

export const getTableActionsDiscounts = () => [
    {
        key: 'editDiscount',
        title: 'Editar',
        tooltipContent: 'Editar descuento',
        className: buttonStyles.base,
        isIconOnly: true,
        icon: Edit
    },
    {
        key: 'deleteDiscount',
        title: 'Eliminar',
        tooltipContent: 'Eliminar descuento',
        className: buttonStyles.base,
        isIconOnly: true,
        icon: Trash
    }
]