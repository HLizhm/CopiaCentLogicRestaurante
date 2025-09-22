import { buttonStyles } from "../ui/buttonStyles";
import { NotebookTabsIcon, Trash2 } from "lucide-react";
export const getProductsAction = () => [
    {
        key: 'editProduct',
        className: buttonStyles.base,
        tooltipContent: 'Editar producto',
        isIconOnly: true,
        sm: 'sm',
        icon: NotebookTabsIcon,
    },
    {
        key: 'deleteProduct',
        className: buttonStyles.base,
        tooltipContent: 'Eliminar producto',
        isIconOnly: true,
        sm: 'sm',
        icon: Trash2,
    }
]