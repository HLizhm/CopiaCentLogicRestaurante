import { NotebookTabsIcon, Trash2 } from "lucide-react";

export const getOrderActions = (tableId, orderId) => [
    {
        name: 'Ver detalles del pedido',
        value: 'viewOrderDetails',
        icon: NotebookTabsIcon,
        href: `/dashboard/take-order/table/${tableId}/${orderId}`
    },
    {
        name: 'Eliminar pedido',
        value: 'deleteOrder',
        icon: Trash2,
        href: null
    }
]