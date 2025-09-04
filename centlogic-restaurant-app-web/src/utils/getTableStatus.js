import { CalendarX, Check, CopyX } from "lucide-react";

export const getTableStatus = (status) => {
        switch(status) {
            case "Ocupada":
                return {
                    chipColor: "bg-[#EB4335] text-white font-medium",
                    cardBorder: "border-red-200",
                    icon: CalendarX
                };
            case "Disponible":
                return {
                    chipColor: "bg-[#9ED48F] text-[#5D6363] font-medium",
                    cardBorder: "border-green-200",
                    icon: Check,
                };
            case "No disponible":
                return {
                    chipColor: "bg-gray-200 text-shadow-black font-medium",
                    cardBorder: "border-gray-200",
                    icon: CopyX
                };
        }
    };