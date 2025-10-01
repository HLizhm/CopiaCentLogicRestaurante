import { Edit, Trash, ViewIcon } from "lucide-react";
import { buttonStyles } from "../ui/buttonStyles";

export const getTableProductsActions = () => [
    {
        name: "viewIngredients",
        tooltipContent: "Ver ingredientes",
        className: buttonStyles.base,
        isIconOnly: true,
        size: "sm",
        icon: ViewIcon
    },
    {
        name: 'editProduct',
        tooltipContent: 'Editar producto',
        className: buttonStyles.base,
        isIconOnly: true,
        size: 'sm',
        icon: Edit
    },
    {
        name: 'deleteProduct',
        tooltipContent: 'Eliminar producto',
        className: buttonStyles.base,
        isIconOnly: true,
        size: 'sm',
        icon: Trash
    }
]