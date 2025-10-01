import { View } from "lucide-react"
import { buttonStyles } from "../ui/buttonStyles"
export const getTableActionsWaste = () => [
    {
        key: 'view',
        title: 'Ver',
        tooltipContent: 'Ver detalles de la merma',
        className: buttonStyles.base,
        isIconOnly: true,
        icon: View
    },
]