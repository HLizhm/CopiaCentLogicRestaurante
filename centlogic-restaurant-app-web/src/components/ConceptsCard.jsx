import { Card, CardBody, CardHeader } from "@heroui/react";
import AppTable from "./AppTable";

export default function ConceptsCard({ billColumns, billFolio, billConcepts }) {
    return (
        <Card>
            <CardHeader>
                <h3 className="text-lg font-semibold text-[#5D6363]">Conceptos</h3>
            </CardHeader>
            <CardBody>
                <AppTable
                    arialLabel={"Tabla de conceptos de la factura"}
                    rows={billConcepts}
                    columns={billColumns}
                    ariaLabel={`Tabla de conceptos de la factura no. ${billFolio}`}
                    emptyStateMessage={"No hay conceptos disponibles."}
                />
            </CardBody>
        </Card>
    )
}