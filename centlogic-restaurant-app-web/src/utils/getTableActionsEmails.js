import { Edit2, Trash2 } from "lucide-react";
import { buttonStyles } from "../ui/buttonStyles";
export const getTableActionsEmails = () => [
    {
        key: "editEmail",
        title: "Editar",
        tooltipContent: "Editar correo electrónico",
        className: buttonStyles.base,
        isIconOnly: true,
        size: "sm",
        icon: Edit2
    },
    {
        key: "deleteEmail",
        title: "Eliminar",
        tooltipContent: "Eliminar correo electrónico",
        className: buttonStyles.base,
        isIconOnly: true,
        size: "sm",
        icon: Trash2
    }
]