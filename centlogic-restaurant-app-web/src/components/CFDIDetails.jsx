import { Card, CardBody, CardHeader } from "@heroui/react";
import { MapPin } from "lucide-react";

export default function CFDIDetailsReceiverOrIssuer({
    businessName,
    rfc,
    taxRegime,
    isReceiver = false,
    cfdifUsage = "",
    address = {}
}) {
    return (
        <Card aria-label="Detalles del CFDI">
            <CardHeader>
                <h3 className="text-lg font-semibold text-[#5D6363]">Datos del {isReceiver ? "Receptor" : "Emisor"}</h3>
            </CardHeader>
            <CardBody className="space-y-2">
                <div className="text-[#5D6363]">
                    <label className="text-small font-medium ">Razón Social</label>
                    <p className="text-medium font-semibold">{businessName}</p>
                </div>
                <div className="text-[#5D6363]">
                    <label className="text-small font-medium text-[#5D6363]">RFC</label>
                    <p className="text-medium font-mono">{rfc}</p>
                </div>
                {isReceiver && (
                    <div className="text-[#5D6363]">
                        <label className="text-small font-medium text-[#5D6363]">Uso de CFDI</label>
                        <p className="text-small">{cfdifUsage}</p>
                    </div>
                )}
                <div>
                    <label className="text-small font-medium text-[#5D6363]">Régimen Fiscal</label>
                    <p className="text-small">{taxRegime}</p>
                </div>
                <div>
                    <label className="text-small font-medium text-[#5D6363]">Domicilio</label>
                    <div className="flex items-start gap-1">
                        <MapPin className="w-4 h-4 text-default-400 mt-0.5" />
                        <div className="text-small">
                            <p>{address.street}</p>
                            <p>{address.neighborhood}, {address.municipality}</p>
                            <p>{address.state}, CP {address.postalCode}</p>
                            <p>{address.country}</p>
                        </div>
                    </div>
                </div>
            </CardBody>
        </Card>
    )
}