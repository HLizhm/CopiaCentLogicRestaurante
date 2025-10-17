import AppTable from "../components/AppTable"
import useHeaderEffect from "../hooks/useHeaderEffect"
import { cashierData } from "../mock/cashierData"
import { getTableCashierActions } from "../utils/getTableActionsCashier"
import { getTableColumnsCashier } from "../utils/getTableColumnsCashier"

export default function CashierHome() {
    useHeaderEffect({
        title: "Caja",
        description: "Gestiona las operaciones de caja, pagos, historial de tickets, cortes de caja, arqueo y mucho más.",
    })
    const actions = getTableCashierActions()
    const columns = getTableColumnsCashier()
    return (
        <div className="flex flex-row p-6 max-w-7xl mx-auto gap-x-12">
            <AppTable
                emptyStateMessage={"No hay cortes de caja disponibles"}
                columns={columns}
                ariaLabel={"Lista de cortes de caja"}
                rows={cashierData}
                showActions={true}
                actions={actions}
            />
        </div>
    )
}