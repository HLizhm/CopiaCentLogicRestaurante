import { Tab, Tabs } from "@heroui/react"
import useHeaderEffect from "../hooks/useHeaderEffect"

export default function CashierHome() {
    useHeaderEffect({
        title: "Caja",
        description: "Gestiona las operaciones de caja, pagos, historial de tickets, cortes de caja, arqueo y mucho más.",
    })
    return (
        <div className="flex flex-row p-6 max-w-7xl mx-auto gap-x-12">
            <Tabs>
                <Tab>
                    
                </Tab>
            </Tabs>
        </div>
    )
}