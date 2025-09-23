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
                    <div className="flex justify-between items-center mb-4">
                        <SearchInput
                            placeholder={"Buscar facturas por correo..."}
                            className="w-80"
                        />
                        <div className="flex gap-3 items-center">
                            <DatePicker
                                aria-label="Selecciona una fecha"
                                className="min-w-fit"
                            />
                            <GeneralFilter
                                placeholder={"Filtrar facturas por estado..."}
                                arialLabel="Selecciona un filtro"
                                optionFilters={tableBillFilter}
                                className="w-84"
                            />
                        </div>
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
                    <div className="flex justify-between mb-4 items-center">
                        <SearchInput
                            placeholder={"Buscar métodos de pago por nombre..."}
                            className="w-80"
                        />
                        <div className="flex gap-3 items-center">
                            <GeneralFilter
                                placeholder={"Filtrar métodos de pago por estado..."}
                                arialLabel="Selecciona un filtro"
                                optionFilters={tableBillFilter}
                                className="w-64"
                            />
                            <ItemWithTooltip
                                arialLabel="Agregar Método de Pago"
                                tooltipContent="Agregar un método de pago al sistema"
                                label="Agregar Método de Pago"
                                icon={PlusCircle}
                                className={`${buttonStyles.base} font-medium`}
                            />
                        </div>
                    </div>
                    <AppTable
                        rows={tablePaymentData}
                        arialLabel={"Métodos de Pago"}
                        columns={paymentsColumns}
                        actions={actionsPayments}
                        emptyStateMessage={"No hay métodos de pago disponibles."}
                    />
                </Tab>
                <Tab key="emails" title="Correos Electrónicos">
                    <div className="flex justify-between mb-4 items-center">
                        <SearchInput
                            placeholder={"Buscar correos electrónicos..."}
                            className="w-80"
                        />
                        <div className="flex gap-3 items-center">
                            <GeneralFilter
                                placeholder={"Filtrar correos electrónicos por estado..."}
                                arialLabel="Selecciona un filtro"
                                optionFilters={tableBillFilter}
                                className="w-64"
                            />
                            <ItemWithTooltip
                                arialLabel="Agregar Correo Electrónico"
                                tooltipContent="Agregar un correo electrónico al sistema"
                                label="Agregar Correo Electrónico"
                                icon={PlusCircle}
                                className={`${buttonStyles.base} font-medium`}
                            />
                        </div>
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