import useHeaderEffect from "../hooks/useHeaderEffect"
import { useParams } from "react-router-dom";


import { Tab, Tabs } from "@heroui/react";


import OrderSummary from "../components/order-summary/OrderSummary";
import MenuItem from "../components/MenuItem";

import { orderItems } from "../mock/orderItems";
import { foodMenu } from "../mock/foodMenu";
import { drinksMenu } from "../mock/drinksMenu";

export default function AddProductsToOrder() {
    const { orderId } = useParams();
    useHeaderEffect({
        title: "Agregar productos al pedido",
        description: `Selecciona los productos que deseas agregar al pedido no. ${orderId}`,
        isNested: true,
    })
    return (
        <div className="flex flex-row p-6 max-w-7xl mx-auto gap-x-12">
            <div className="w-3/4">
                <Tabs fullWidth className="w-full" defaultSelectedKey="food">
                    <Tab title="Comida" key="food">
                        <div className="grid grid-cols-3 gap-4">
                            {foodMenu.map(item => (
                                <MenuItem
                                    isModalOpen={false}
                                    key={item.id}
                                    name={item.name}
                                    description={item.description}
                                    image={item.image}
                                />
                            ))}
                        </div>
                    </Tab>
                    <Tab title="Bebidas" key="drinks">
                        <div className="grid grid-cols-3 gap-4">
                            {drinksMenu.map(item => (
                                <MenuItem
                                    key={item.id}
                                    name={item.name}
                                    description={item.description}
                                    image={item.image}
                                />
                            ))}
                        </div>
                    </Tab>
                </Tabs>
            </div>

            <OrderSummary
                orderNumber={"1"}
                orderItems={orderItems}
            />
        </div>
    )
}