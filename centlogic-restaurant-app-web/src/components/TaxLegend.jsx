import { Card, CardBody } from "@heroui/react";
export default function TaxLegend() {
    return (
        <Card>
            <CardBody>
                <div className="text-tiny text-default-500 space-y-1">
                    <p><strong>ESTE DOCUMENTO ES UNA REPRESENTACIÓN IMPRESA DE UN CFD</strong></p>
                    <p>Este comprobante fiscal digital contiene un sello digital del contribuyente que lo expidió, así como un timbre fiscal digital del SAT, conforme a la legislación fiscal vigente.</p>
                    <p>Puede verificar la autenticidad de este documento en el portal del SAT: www.sat.gob.mx</p>
                </div>
            </CardBody>
        </Card>
    )
}