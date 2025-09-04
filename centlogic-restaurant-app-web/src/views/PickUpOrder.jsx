import useHeaderEffect from "../hooks/useHeaderEffect"
import { tabsTakeOrder } from "../constants/tabsTakeOrder";
import TabSelector from "../components/TabSelector";
export default function PickUpOrder() {
    useHeaderEffect({
        title: "Pedido para recoger",
        description: "Detalles sobre el pedido para recoger",
        isNested: true,
    });


    return (
        <div className="p-4">
            <TabSelector tabs={tabsTakeOrder} />
        </div>
    );
}