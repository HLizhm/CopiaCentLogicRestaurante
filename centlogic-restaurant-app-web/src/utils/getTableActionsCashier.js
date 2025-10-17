import { Edit, EyeIcon } from "lucide-react";
import{ buttonStyles } from "../ui/buttonStyles";

export const getTableCashierActions = () => [
    {
        key: 'view',
        title: 'Ver corte',
        tooltipContent: 'Ver detalles del corte de caja',
        className: buttonStyles.base,
        isIconOnly: true,
        icon: EyeIcon
    },
    {
        key: 'edit',
        title: 'Editar corte',
        tooltipContent: 'Editar detalles del corte de caja',
        className: buttonStyles.base,
        isIconOnly: true,
        icon: Edit
    }
]