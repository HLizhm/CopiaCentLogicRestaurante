import { CardHeader, Chip } from "@heroui/react";
import { Utensils } from "lucide-react";

export default function CardTableHeader({ tableNumber, tableStatus, chipColor, icon: Icon }) {
    return (
        <CardHeader className="flex flex-row justify-between items-center p-4 pb-2 bg-[#5D6363] mb-2">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-white rounded-full shadow-sm">
                    <Utensils size={20} className="text-[#5D6363]" />
                </div>
                <h2 className="font-bold text-white">
                    Mesa {tableNumber}
                </h2>
            </div>

            <Chip
                variant="solid"
                size="sm"
                className={`font-medium ${chipColor} p-2 gap-x-1`}
                color={chipColor}
                startContent={Icon ? <Icon className="w-4 h-4" /> : null}
            >
                {tableStatus}
            </Chip>
        </CardHeader>
    )
}