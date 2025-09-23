import { DatePicker, Tab, Tabs } from "@heroui/react"
import { PlusCircle } from "lucide-react"
import AppTable from "../components/AppTable"
import ItemWithTooltip from "../components/ItemWithTooltip"
import GeneralFilter from "../components/GeneralFilter"
import { buttonStyles } from "../ui/buttonStyles"
import useHeaderEffect from "../hooks/useHeaderEffect"
import { tableBillsData } from "../mock/tableBillsData"
import { tablePaymentData } from "../mock/tablePaymentData"
import { tableEmailData } from "../mock/tableEmailData"
import { tableBillFilter } from "../constants/tableBillFilter"
import { getTableBillsColumns } from "../utils/getTableBillsColumns"
import { getTablePaymentsColumns } from "../utils/getTablePaymentsColumns"
import { getTableEmailColumns } from "../utils/getTableEmailColumns"
import { getTableActionsBills } from "../utils/getTableActionsBills"
import { useNavigate } from "react-router-dom"
import { getTableActionsPaymentMethods } from "../utils/getTableActionsPaymentMethods"
import { getTableActionsEmails } from "../utils/getTableActionsEmails"
import SearchInput from "../components/SearchInput"

export default function ManagerActions() {
    useHeaderEffect({
        title: 'Administración de Gerentes',
        description: 'Gestiona las funciones del restaurante, incluyendo correos, facturas y formas de pago.',
    })
    const navigate = useNavigate();
    const billsColumns = getTableBillsColumns();
    const paymentsColumns = getTablePaymentsColumns();
    const emailColumns = getTableEmailColumns();
    const actionsBills = getTableActionsBills(tableBillsData.id, navigate);
    const actionsPayments = getTableActionsPaymentMethods();
    const actionsEmails = getTableActionsEmails();

    return (
        <div className="flex flex-col p-6 max-w-7xl mx-auto">
            <Tabs aria-label="Staff Management Tabs" fullWidth >
                <Tab key="bills" title="Facturas">
                    <div className="justify-between flex items-center mb-4">
                        <SearchInput
                            placeholder={"Buscar facturas..."}
                            className="w-1/3"
                        />
                        <DatePicker
                            aria-label="Selecciona una fecha"
                            className="min-w-fit"
                        />
                        <GeneralFilter
                            arialLabel="Selecciona un filtro"
                            optionFilters={tableBillFilter}
                            className="min-w-fit"
                        />
                    </div>
                    <AppTable
                        rows={tableBillsData}
                        arialLabel={"Facturas"}
                        columns={billsColumns}
                        actions={actionsBills}
                        emptyStateMessage={"No hay facturas disponibles."}
                    />
                </Tab>
                <Tab key="payments" title="Métodos de Pago">
                    <div className="justify-end flex">
                        <ItemWithTooltip
                            arialLabel="Agregar Cajero"
                            tooltipContent="Agregar un cajero al sistema"
                            label="Agregar Cajero"
                            icon={PlusCircle}
                            className={`${buttonStyles.base} font-medium mb-4 mt-2`}
                        />
                    </div>
                    <AppTable
                        rows={tablePaymentData}
                        arialLabel={"Métodos de Pago"}
                        columns={paymentsColumns} actions={actionsPayments}
                        emptyStateMessage={"No hay métodos de pago disponibles."}
                    />
                </Tab>
                <Tab key="emails" title="Correos Electrónicos">
                    <div className="justify-end flex">
                        <ItemWithTooltip
                            tooltipContent="Agregar un cajero al sistema"
                            label="Agregar Cajero"
                            icon={PlusCircle}
                            className={`${buttonStyles.base} font-medium mb-4 mt-2`}
                        />
                    </div>
                    <AppTable
                        rows={tableEmailData}
                        ariaLabel={"Correos Electrónicos"}
                        columns={emailColumns}
                        actions={actionsEmails}
                        emptyStateMessage={"No hay correos electrónicos disponibles."}
                    />
                </Tab>
            </Tabs>
        </div>
    )
}