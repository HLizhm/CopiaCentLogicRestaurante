import { Banknote, EyeIcon } from "lucide-react";
import { buttonStyles } from "../ui/buttonStyles"
export const getTableOrderHistoryActions = (orderId, navigate) => [
    {
        key: "viewDetails",
        className: buttonStyles.base,
        tooltipContent: "Ver Detalles del pedido",
        isIconOnly: true,
        sm: "sm",
        icon: EyeIcon,
        onPress: (item) => navigate(`/dashboard/order-history/${orderId || item.id}`), // Navegar a la ruta de detalles del pedido

    },
    {
        key: "getInvoice",
        className: buttonStyles.base,
        tooltipContent: "Obtener factura",
        isIconOnly: true,
        label: "Facturar",
        sm: "sm",
        icon: Banknote,
        onPress: (item) => navigate(`/dashboard/order-history/invoice/${orderId || item.id}`), // Navegar a la ruta de detalles del pedido
    }
];