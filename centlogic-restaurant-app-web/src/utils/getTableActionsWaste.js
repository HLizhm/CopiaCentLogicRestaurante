import { Edit, Trash2, View } from "lucide-react"
import { buttonStyles } from "../ui/buttonStyles"
export const getTableActionsWaste = () => [
    {
        key: 'edit',
        title: 'Editar',
        tooltipContent: 'Editar merma',
        className: buttonStyles.base,
        isIconOnly: true,
        icon: Edit
    },
    {
        key: 'delete',
        title: 'Eliminar',
        tooltipContent: 'Eliminar merma',
        className: buttonStyles.base,
        isIconOnly: true,
        icon: Trash2
    }
]