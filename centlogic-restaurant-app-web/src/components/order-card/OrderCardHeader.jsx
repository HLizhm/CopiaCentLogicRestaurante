import { CardHeader, Chip } from "@heroui/react";
import { Clock, Table } from "lucide-react";
import { getStatusConfigOrder } from "../../utils/getStatusConfigOrder";

export default function OrderCardHeader({ numberTable, time, orderNumber, status }) {
    const statusConfig = getStatusConfigOrder(status);
    const Icon = statusConfig.icon;
    
    return (
        <CardHeader className="flex gap-3 pb-2 bg-[#5D6363]">
            <div className="flex flex-col flex-1">
                <div className="flex flex-row justify-between">
                    <div className="flex items-center gap-2 mb-1">
                        <Table className="w-6 h-6 text-white" />
                        <span className="text-2xl text-white font-bold">
                            Mesa: {numberTable}
                        </span>
                    </div>
                    <div className="flex items-center gap-1 text-small text-white font-bold">
                        <Clock className="w-4 h-4" />
                        {time}
                    </div>
                </div>
                <div className="flex items-center justify-between mt-2 gap-x-2">
                    <h3 className="text-large font-semibold text-white">
                        Orden #{orderNumber}
                    </h3>
                    <Chip
                        startContent={Icon && <Icon className="w-4 h-4" />}
                        variant={statusConfig.variant}
                        color={statusConfig.color}
                        size="sm"
                        className={`font-medium p-2 gap-x-1 ${statusConfig.textColor} ${statusConfig.chipColor}`}
                    >
                        {status}
                    </Chip>
                </div>
            </div>
        </CardHeader>
    )
}