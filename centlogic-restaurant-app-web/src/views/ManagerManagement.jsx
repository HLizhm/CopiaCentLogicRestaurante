import { Tab, Tabs } from "@heroui/react"
import useHeaderEffect from "../hooks/useHeaderEffect"

export default function ManagerManagement() {
    useHeaderEffect({
        title: 'Administración de Gerentes',
        description: 'Gestiona las funciones del restaurante, incluyendo correos, facturas y formas de pago.',
    })
    return (
        <div className="flex flex-col p-6 max-w-7xl mx-auto">
            <Tabs aria-label="Staff Management Tabs" fullWidth >
                <Tab key="bills" title="Facturas">

                </Tab>
                <Tab key="payments" title="Métodos de Pago">

                </Tab>
                <Tab key="emails" title="Correos Electrónicos">

                </Tab>
            </Tabs>
        </div>
    )
}