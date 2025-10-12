import { Tab, Tabs } from "@heroui/react"
import AppTable from "../components/AppTable"
import { PlusCircle } from "lucide-react"
import ItemWithTooltip from "../components/ItemWithTooltip"
import useHeaderEffect from "../hooks/useHeaderEffect"
import { getTableStaffColumns } from "../utils/getTableStaffColumns"
import { waiterList } from "../mock/waiterList"
import { getTableWaiterActions } from "../utils/getTableWaiterActions"
import { getTableAdminActions } from "../utils/getTableAdminActions"
import { getTableCashierActions } from "../utils/getTableCashierActions"
import { buttonStyles } from "../ui/buttonStyles"
import SearchInput from "../components/SearchInput"
import GeneralFilter from "../components/GeneralFilter"

export default function StaffManagement() {
    const columns = getTableStaffColumns();
    const actionsWaiters = getTableWaiterActions();
    const actionsAdmins = getTableAdminActions();
    const actionsCashiers = getTableCashierActions();
    useHeaderEffect({
        title: 'Administración de Personal',
        description: 'Gestiona el personal del restaurante, incluyendo roles y permisos.',
    })
    return (
        <div className="flex flex-col p-6 max-w-7xl mx-auto">
            <Tabs aria-label="Staff Management Tabs" fullWidth >
                <Tab key="waiters" title="Meseros">
                    <div className="flex justify-between items-center mb-4">
                        <SearchInput
                            placeholder={"Buscar mesero..."}
                            className="w-80"
                        />
                        <div className="flex gap-3 items-center">
                            <GeneralFilter
                                placeholder={"Filtrar meseros por estado..."}
                                ariaLabel="Selecciona un filtro"
                                optionFilters={[]}
                                className="w-84"
                            />

                            <ItemWithTooltip
                                tooltipContent="Agregar un mesero al sistema"
                                label="Agregar Mesero"
                                icon={PlusCircle}
                                className={`${buttonStyles.base} font-medium mb-4 mt-2`}
                            />
                        </div>
                    </div>
                    <AppTable
                        emptyStateMessage={"No hay meseros disponibles."}
                        columns={columns}
                        ariaLabel={"Lista de meseros"}
                        rows={waiterList}
                        showActions={true}
                        actions={actionsWaiters}
                    />
                </Tab>
                <Tab key="cashiers" title="Cajeros">
                    <div className="flex justify-between items-center mb-4">
                        <SearchInput
                            placeholder={"Buscar cajero..."}
                            className="w-80"
                        />
                        <div className="flex gap-3 items-center">
                            <GeneralFilter
                                placeholder={"Filtrar cajeros por estado..."}
                                ariaLabel="Selecciona un filtro"
                                optionFilters={[]}
                                className="w-84"
                            />

                            <ItemWithTooltip
                                tooltipContent="Agregar un cajero al sistema"
                                label="Agregar Cajero"
                                icon={PlusCircle}
                                className={`${buttonStyles.base} font-medium mb-4 mt-2`}
                            />
                        </div>
                    </div>
                    <AppTable
                        emptyStateMessage={"No hay cajeros disponibles."}
                        columns={columns}
                        ariaLabel={"Lista de cajeros"}
                        rows={waiterList}
                        showActions={true}
                        actions={actionsCashiers}
                    />
                </Tab>
                <Tab key="admins" title="Administradores">
                    <div className="flex justify-between items-center mb-4">
                        <SearchInput
                            placeholder={"Buscar Administrador..."}
                            className="w-80"
                        />
                        <div className="flex gap-3 items-center">
                            <GeneralFilter
                                placeholder={"Filtrar administradores por estado..."}
                                ariaLabel="Selecciona un filtro"
                                optionFilters={[]}
                                className="w-84"
                            />
                            <ItemWithTooltip
                                tooltipContent="Agregar un administrador al sistema"
                                label="Agregar Administrador"
                                icon={PlusCircle}
                                className={`${buttonStyles.base} font-medium mb-4 mt-2`}
                            />
                        </div>
                    </div>
                    <AppTable
                        emptyStateMessage={"No hay administradores disponibles."}
                        columns={columns}
                        ariaLabel={"Lista de administradores"}
                        rows={waiterList}
                        showActions={true}
                        actions={actionsAdmins}
                    />
                </Tab>
            </Tabs>
        </div>
    )
}