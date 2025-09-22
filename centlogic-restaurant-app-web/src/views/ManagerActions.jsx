import { Tab, Tabs } from "@heroui/react"
import AppTable from "../components/AppTable"

import useHeaderEffect from "../hooks/useHeaderEffect"

import { getTableBillsColumns } from "../utils/getTableBillsColumns"
import { getTablePaymentsColumns } from "../utils/getTablePaymentsColumns"
import { getTableEmailColumns } from "../utils/getTableEmailColumns"

export default function ManagerActions() {
    useHeaderEffect({
        title: 'Administración de Gerentes',
        description: 'Gestiona las funciones del restaurante, incluyendo correos, facturas y formas de pago.',
    })
    const billsColumns = getTableBillsColumns();
    const paymentsColumns = getTablePaymentsColumns();
    const emailColumns = getTableEmailColumns();

    return (
        <div className="flex flex-col p-6 max-w-7xl mx-auto">
            <Tabs aria-label="Staff Management Tabs" fullWidth >
                <Tab key="bills" title="Facturas">
                    <AppTable
                        columns={billsColumns}
                        emptyStateMessage={"No hay facturas disponibles."}

                    />
                </Tab>
                <Tab key="payments" title="Métodos de Pago">
                    <AppTable
                        columns={paymentsColumns}
                        emptyStateMessage={"No hay métodos de pago disponibles."}
                    />
                </Tab>
                <Tab key="emails" title="Correos Electrónicos">
                    <AppTable
                        columns={emailColumns}
                        emptyStateMessage={"No hay correos electrónicos disponibles."}
                    />
                </Tab>
            </Tabs>
        </div>
    )
}