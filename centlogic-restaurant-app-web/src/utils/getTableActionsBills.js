import { EyeIcon } from "lucide-react";
import { buttonStyles } from "../ui/buttonStyles";

export const getTableActionsBills = (billId, navigate) => [
    {
        key: 'viewBill',
        className: buttonStyles.base,
        tooltipContent: 'Ver detalles de la factura',
        isIconOnly: true,
        sm: 'sm',
        icon: EyeIcon,
        onPress: (item) => navigate(`/dashboard/manager/bill-overview/${billId || item.id}`),
    }
]