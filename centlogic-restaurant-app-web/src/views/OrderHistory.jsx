import { useNavigate } from "react-router-dom";
import AppTable from "../components/AppTable";
import useHeaderEffect from "../hooks/useHeaderEffect"
import { getTableOrderHistoryColumns } from "../utils/getTableOrderHistoryColumns"
import { getTableOrderHistoryActions } from "../utils/getTableOrderHistoryActions"
import { orderHistorydata } from "../mock/orderHistoryData";

export default function OrderHistory() {
    useHeaderEffect({
        title: "Historial de pedidos",
        description: "Ver y gestionar pedidos anteriores",
        isNested: false
    })

    const columns = getTableOrderHistoryColumns();
    const navigate = useNavigate();
    const actions = getTableOrderHistoryActions(orderHistorydata.id, navigate);
    return (
        <div className="flex flex-col p-6 max-w-7xl mx-auto">
            <AppTable
                arialLabel="Tabla de historial de pedidos"
                emptyStateMessage="No hay pedidos en el historial"
                rows={orderHistorydata}
                actions={actions}
                showActions={true}
                columns={columns}
            />
        </div>
    )
}