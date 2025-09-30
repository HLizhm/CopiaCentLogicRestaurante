import { Edit, Trash2 } from "lucide-react";
import { buttonStyles

 } from "../ui/buttonStyles";
export const getTableActionsSupply = () => [
    {
        key: 'editSupply',
        className: buttonStyles.base,
        tooltipContent: 'Editar insumo',
        isIconOnly: true,
        sm: 'sm',
        icon: Edit
    },
    {
        key: 'deleteSupply',
        className: buttonStyles.base,
        tooltipContent: 'Eliminar insumo',
        isIconOnly: true,
        sm: 'sm',
        icon: Trash2
    }
]