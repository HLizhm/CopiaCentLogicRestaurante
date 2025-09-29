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
import SummaryBill from "../components/SummaryBill";
import TaxLegend from "../components/TaxLegend";

export default function BillOverview() {
    const { billId } = useParams();

    useHeaderEffect({
        title: `Factura Fiscal Digital #${billId}`,
        description: 'CFDI 4.0 - Comprobante Fiscal',
        isNested: true,
    })
    const columns = getBillOverviewColumns();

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

            <ConceptsCard
                billColumns={columns}
                billFolio={billData.folio}
                billConcepts={billData.concepts}
            />


            <SummaryBill
                total={billData.total}
                subtotal={billData.subtotal}
                ivaTax={billData.taxes.vat.amount}
                currency={billData.currency}
                issueDate={billData.issueDate}
                exchangeRate={billData.exchangeRate}
            />
            <TaxLegend />
        </div>
    )
}