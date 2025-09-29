import { Card, CardBody, CardHeader } from "@heroui/react";
import { Calendar } from "lucide-react";

export default function ReceiptCard({ folio, uuid, issueDate, paymentMethod, paymentForm }) {
    return (
        <Card>
            <CardHeader>
                <h2 className="text-xl font-semibold">Datos del Comprobante</h2>
            </CardHeader>
            <CardBody>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="text-small font-medium text-default-600">Folio</label>
                        <p className="text-large font-bold">{folio}</p>
                    </div>
                    <div>
                        <label className="text-small font-medium text-default-600">UUID</label>
                        <p className="text-small font-mono break-all">{uuid}</p>
                    </div>
                    <div>
                        <label className="text-small font-medium text-default-600">Fecha y Hora de Emisión</label>
                        <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4 text-default-400" />
                            <p className="text-small">{issueDate}</p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-small font-medium text-default-600">Método de Pago</label>
                        <p className="text-small">{paymentMethod}</p>
                    </div>
                    <div>
                        <label className="text-small font-medium text-default-600">Forma de Pago</label>
                        <p className="text-small">{paymentForm}</p>
                    </div>
                </div>
            </CardBody>
        </Card>
    )
}