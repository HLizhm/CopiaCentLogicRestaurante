import { Edit2, Trash2 } from "lucide-react";
import { buttonStyles } from "../ui/buttonStyles";

export const getTableActionsPaymentMethods = () => [
    {
        key: "editPaymentMethod",
        title: "Editar",
        tooltipContent: "Editar método de pago",
        className: buttonStyles.base,
        isIconOnly: true,
        size: "sm",
        icon: Edit2
    },
    {
        key: "deletePaymentMethod",
        title: "Eliminar",
        tooltipContent: "Eliminar método de pago",
        className: buttonStyles.base,
        isIconOnly: true,
        size: "sm",
        icon: Trash2
    }
]