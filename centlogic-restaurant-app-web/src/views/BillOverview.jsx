import { useParams } from "react-router-dom"
import useHeaderEffect from "../hooks/useHeaderEffect"
import {
    Card,
    CardBody,
    CardHeader,
    Divider,
    Button,
    Chip,
} from "@heroui/react"
import { Download, FileText, Shield, Calendar, MapPin } from "lucide-react"
import ConceptsCard from "../components/ConceptsCard";
import ItemWithTooltip from "../components/ItemWithTooltip";

import { buttonStyles } from "../ui/buttonStyles";

import { getBillOverviewColumns } from "../utils/getBillOverviewColumns";
import { billData } from "../mock/billData";
import { downloadIcon } from "../constants/icons";
import ReceiptCard from "../components/ReceiptCard";
import CFDIDetailsReceiverOrIssuer from "../components/CFDIDetails";

export default function BillOverview() {
    const { billId } = useParams();

    useHeaderEffect({
        title: `Factura Fiscal Digital #${billId}`,
        description: 'CFDI 4.0 - Comprobante Fiscal',
    })
    const columns = getBillOverviewColumns();
    // Datos mock de la factura - Principio Nielsen 6: Reconocimiento vs. memoria
    const facturaData = {
        folio: "A001-00000123",
        serie: "A",
        numeroFactura: "001-00000123",
        uuid: "12345678-1234-5678-9012-123456789012",
        fechaEmision: "2025-09-23T14:30:00",
        fechaTimbrado: "2025-09-23T14:31:15",
        emisor: {
            razonSocial: "CentLogic Restaurant S.A. de C.V.",
            rfc: "CRE123456ABC",
            regimenFiscal: "601 - General de Ley Personas Morales",
            domicilio: {
                calle: "Av. Reforma 123",
                colonia: "Centro",
                municipio: "Ciudad de México",
                estado: "CDMX",
                cp: "06000",
                pais: "México"
            }
        },
        receptor: {
            razonSocial: "Juan Pérez García",
            rfc: "PEGJ850315ABC",
            regimenFiscal: "605 - Sueldos y Salarios e Ingresos Asimilados a Salarios",
            usoCFDI: "G01 - Adquisición de mercancías",
            domicilio: {
                calle: "Calle Falsa 456",
                colonia: "Roma Norte",
                municipio: "Ciudad de México",
                estado: "CDMX",
                cp: "06700",
                pais: "México"
            }
        },
        conceptos: [
            {
                cantidad: 2,
                unidad: "PZA",
                descripcion: "Pizza Margherita Grande",
                valorUnitario: 250.00,
                importe: 500.00,
                descuento: 0.00
            },
            {
                cantidad: 3,
                unidad: "PZA",
                descripcion: "Refresco Coca-Cola 355ml",
                valorUnitario: 35.00,
                importe: 105.00,
                descuento: 0.00
            },
            {
                cantidad: 1,
                unidad: "SRV",
                descripcion: "Servicio de Mesa",
                valorUnitario: 60.50,
                importe: 60.50,
                descuento: 0.00
            }
        ],
        subtotal: 665.50,
        descuentos: 0.00,
        impuestos: {
            iva: {
                base: 665.50,
                tasa: 0.16,
                importe: 106.48
            }
        },
        total: 771.98,
        metodoPago: "PUE - Pago en una sola exhibición",
        formaPago: "03 - Transferencia electrónica de fondos",
        moneda: "MXN",
        tipoCambio: "1.0000"
    };

    return (
        <div className="p-6 max-w-6xl mx-auto space-y-6">
            <div className="flex justify-end items-center">
                <ItemWithTooltip
                    label={"Descargar PDF"}
                    tooltipContent={"Descargar PDF"}
                    className={buttonStyles.base}
                    icon={downloadIcon}
                />
            </div>
            <ReceiptCard
                folio={billData.folio}
                uuid={billData.uuid}
                issueDate={billData.issueDate}
                paymentMethod={billData.paymentMethod}
                paymentForm={billData.paymentForm}
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <CFDIDetailsReceiverOrIssuer
                    rfc={billData.issuer.rfc}
                    businessName={billData.issuer.businessName}
                    taxRegime={billData.issuer.taxRegime}
                    isReceiver={false}
                    address={billData.issuer.address}
                />
                <CFDIDetailsReceiverOrIssuer
                    isReceiver
                    rfc={billData.receiver.rfc}
                    businessName={billData.receiver.businessName}
                    taxRegime={billData.receiver.taxRegime}
                    cfdifUsage={billData.receiver.cfdiUsage}
                    address={billData.receiver.address}
                />
            </div>

            {/* Conceptos - Principio Nielsen 8: Diseño estético y minimalista */}
            <ConceptsCard
                billColumns={columns}
                billFolio={billData.folio}
                billConcepts={billData.concepts}
            />

            {/* Totales - Principio Nielsen 3: Control y libertad del usuario */}
            <Card>
                <CardHeader>
                    <h3 className="text-lg font-semibold">Resumen de Importes</h3>
                </CardHeader>
                <CardBody>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <span className="text-medium">Subtotal:</span>
                            <span className="text-medium font-semibold">${facturaData.subtotal.toFixed(2)} {facturaData.moneda}</span>
                        </div>

                        <div className="flex justify-between items-center">
                            <span className="text-medium">IVA (16%):</span>
                            <span className="text-medium font-semibold">${facturaData.impuestos.iva.importe.toFixed(2)} {facturaData.moneda}</span>
                        </div>

                        <Divider />

                        <div className="flex justify-between items-center">
                            <span className="text-large font-bold">Total:</span>
                            <span className="text-large font-bold text-primary">${facturaData.total.toFixed(2)} {facturaData.moneda}</span>
                        </div>

                        <div className="text-small text-default-500">
                            <p>Tipo de Cambio: {facturaData.tipoCambio}</p>
                            <p>Fecha de Timbrado: {new Date(facturaData.fechaTimbrado).toLocaleString('es-MX')}</p>
                        </div>
                    </div>
                </CardBody>
            </Card>

            {/* Leyendas Fiscales - Cumplimiento Legal */}
            <Card>
                <CardBody>
                    <div className="text-tiny text-default-500 space-y-1">
                        <p><strong>ESTE DOCUMENTO ES UNA REPRESENTACIÓN IMPRESA DE UN CFD</strong></p>
                        <p>Este comprobante fiscal digital contiene un sello digital del contribuyente que lo expidió, así como un timbre fiscal digital del SAT, conforme a la legislación fiscal vigente.</p>
                        <p>Puede verificar la autenticidad de este documento en el portal del SAT: www.sat.gob.mx</p>
                    </div>
                </CardBody>
            </Card>
        </div>
    )
}