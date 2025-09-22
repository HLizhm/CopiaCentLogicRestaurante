import { buttonStyles } from "../ui/buttonStyles";
import { Edit2, Trash } from "lucide-react";
export const getTableAdminActions = () => [
    {
        name: 'editAdmin',
        tooltipContent: 'Editar administrador',
        className: buttonStyles.base,
        isIconOnly: true,
        size: 'sm',
        icon: Edit2
    },
    {
        name: 'deleteAdmin',
        tooltipContent: 'Eliminar administrador',
        className: buttonStyles.base,
        isIconOnly: true,
        size: 'sm',
        icon: Trash
    }
]