import { Tab, Tabs } from "@heroui/react"
import AppTable from "../components/AppTable"


import useHeaderEffect from "../hooks/useHeaderEffect"

import { getTableWaiterColumns } from "../utils/getTableWaiterColumns"

import { waiterList } from "../mock/waiterList"

export default function StaffManagement() {
    const columnsWaiters = getTableWaiterColumns();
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
                        columns={columnsWaiters}
                        ariaLabel={"Lista de meseros"}
                        rows={waiterList}
                        showActions={false}
                    />
                </Tab>
                <Tab key="cashiers" title="Cajeros">
                    <AppTable
                        emptyStateMessage={"No hay cajeros disponibles."}
                        columns={columnsWaiters}
                        ariaLabel={"Lista de cajeros"}
                        rows={waiterList}
                        showActions={false}
                    />
                </Tab>
                <Tab key="admins" title="Administradores">
                    <AppTable
                        emptyStateMessage={"No hay administradores disponibles."}
                        columns={columnsWaiters}
                        ariaLabel={"Lista de administradores"}
                        rows={waiterList}
                        showActions={false}
                    />
                </Tab>
            </Tabs>
        </div>
    )
}