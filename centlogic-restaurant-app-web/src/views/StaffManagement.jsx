import { Tab, Tabs } from "@heroui/react"
import AppTable from "../components/AppTable"


import useHeaderEffect from "../hooks/useHeaderEffect"

import { getTableStaffColumns } from "../utils/getTableStaffColumns"

import { waiterList } from "../mock/waiterList"
import { getTableWaiterActions } from "../utils/getTableWaiterActions"
import { getTableAdminActions } from "../utils/getTableAdminActions"
import { getTableCashierActions } from "../utils/getTableCashierActions"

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