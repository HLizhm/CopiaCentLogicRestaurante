import { Card, CardBody, CardHeader, Divider } from "@heroui/react";
export default function SummaryBill({ subtotal, total, ivaTax, currency, issueDate, exchangeRate }) {
    return (
        <Card>
            <CardHeader>
                <h3 className="text-lg font-semibold">Resumen de Importes</h3>
            </CardHeader>
            <CardBody>
                <div className="space-y-3">
                    <div className="flex justify-between items-center">
                        <span className="text-medium">Subtotal:</span>
                        <span className="text-medium font-semibold">${subtotal.toFixed(2)} {currency}</span>
                    </div>

                    <div className="flex justify-between items-center">
                        <span className="text-medium">IVA (16%):</span>
                        <span className="text-medium font-semibold">${ivaTax.toFixed(2)} {currency}</span>
                    </div>

                    <Divider />

                    <div className="flex justify-between items-center">
                        <span className="text-large font-bold">Total:</span>
                        <span className="text-large font-bold text-[#9ED48F]">${total.toFixed(2)} {currency}</span>
                    </div>

                    <div className="text-small text-[#5D6363]">
                        <p>Tipo de Cambio: {exchangeRate}</p>
                        <p>Fecha de Timbrado: {new Date(issueDate).toLocaleString('es-MX')}</p>
                    </div>
                </div>
            </CardBody>
        </Card>
    )
}