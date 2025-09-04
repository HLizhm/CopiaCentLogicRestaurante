import { CardBody, Divider } from "@heroui/react";
import { User, Clock, DollarSign, CheckCircle, AlertCircle } from "lucide-react";
import EmptyState from "../EmptyState";

export default function CardTableBody({ waiterName, timeElapsed, totalAmount, status }) {

    return (
        <CardBody className="px-4 py-3">
            {/* Información para mesa ocupada */}
            {status === "Ocupada" && (
                <div className="space-y-3">
                    {/* Información del mesero */}
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-[#5D6363] rounded-full">
                                <User size={14} className="text-white" />
                            </div>
                            <span className="text-sm text-[#5D6363] font-medium">
                                Mesero
                            </span>
                        </div>
                        <span className="font-semibold text-sm text-[#5D6363]">
                            {waiterName || "Sin asignar"}
                        </span>
                    </div>

                    {/* Tiempo transcurrido */}
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-100">
                        <div className="flex items-center gap-3">
                            <div className="p-1.5 bg-[#5D6363] rounded-full">
                                <Clock size={14} className="text-white" />
                            </div>
                            <span className="text-sm text-[#5D6363] font-medium">
                                Tiempo
                            </span>
                        </div>
                        <span className="font-semibold text-sm text-[#5D6363]">
                            {timeElapsed}
                        </span>
                    </div>

                    {/* Monto total */}
                    {totalAmount && (
                        <>
                            <Divider className="my-2" />
                            <div className="flex items-center justify-between p-3 bg-[#9ED48F]/10 rounded-lg border border-[#9ED48F]/30">
                                <div className="flex items-center gap-3">
                                    <div className="p-1.5 bg-[#9ED48F] rounded-full">
                                        <DollarSign size={14} className="text-[#5D6363]" />
                                    </div>
                                    <span className="text-sm text-[#5D6363] font-medium">
                                        Total
                                    </span>
                                </div>
                                <span className="font-bold text-lg text-[#5D6363]">
                                    $ {totalAmount}
                                </span>
                            </div>
                        </>
                    )}
                </div>
            )}

            {
                status === "Disponible" && (
                    <EmptyState
                        icon={CheckCircle}
                        title="Mesa Disponible"
                        description="Asigna a un mesero"
                    />
                )
            }

            {
                status === "No disponible" && (
                    <EmptyState
                        icon={AlertCircle}
                        title="Mesa No Disponible"
                        description="Temporalmente no disponible"
                    />
                )
            }
        </CardBody >
    )
}