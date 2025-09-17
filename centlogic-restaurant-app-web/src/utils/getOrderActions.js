import { NotebookTabsIcon, Trash2 } from "lucide-react";
import { buttonStyles } from "../ui/buttonStyles";

export const getOrderActions = (tableId, orderId, navigate) => [
    {
        key: 'viewOrderDetails',
        className: buttonStyles.base,
        tooltipContent: 'Ver detalles del pedido',
        isIconOnly: true,
        sm: 'sm',
        icon: NotebookTabsIcon,
        onPress: (item) => navigate(`/dashboard/take-order/table/${tableId}/edit/${orderId || item.id}`), // Navegar a la ruta de detalles del pedido
    },
    {
        key: 'deleteOrder',
        className: `${buttonStyles.base}`,
        tooltipContent: 'Eliminar pedido',
        isIconOnly: true,
        sm: 'sm',
        icon: Trash2,
    }
]