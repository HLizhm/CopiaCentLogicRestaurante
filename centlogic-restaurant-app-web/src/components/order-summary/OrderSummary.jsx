import { Card, CardBody, CardFooter, Divider, ScrollShadow } from "@heroui/react";
import OrderItem from "./OrderItem";
import TotalSummary from "./TotalSummary";
import EmptyState from "../EmptyState";
import { shoppingCartIcon } from "../../constants/icons";

export default function OrderSummary({ orderItems = [], orderNumber }) {


    return (
        <Card className="h-full p-6 w-1/4 bg-[#5D6363] text-white">
            <CardBody className="p-0">
                <h2 className="text-lg font-semibold mb-2">Resumen del pedido</h2>
                {orderNumber && (
                    <div className="text-sm">
                        <span className="font-medium">Número de pedido: </span>
                        <span>{orderNumber}</span>
                    </div>
                )}
                <Divider className="my-4 bg-gray-400" />

                <ScrollShadow hideScrollBar className="max-h-96" size={5}>
                    {orderItems.length === 0 ? (
                        <EmptyState
                            textColor="white"
                            icon={shoppingCartIcon}
                            title="Carrito vacío"
                            description="Agrega items al pedido"
                        />
                    ) : (
                        <div className="flex flex-col gap-y-4">
                            {orderItems.map((item, index) => (

                                <OrderItem
                                    key={index}
                                    nameItem={item.name}
                                    quantity={item.quantity}
                                    totalPricePerItem={0}
                                    totalPriceAllItems={0}
                                    ingredients={item.ingredients}
                                    notes={item.notes}
                                />
                            ))}
                        </div>
                    )}

                </ScrollShadow>
                <Divider className="my-4 bg-gray-400" />
            </CardBody>

            <CardFooter className="p-0 pt-0">
                <TotalSummary
                    subtotal={0}
                    taxes={0}
                    total={0}
                    itemsCount={orderItems.length}
                />
            </CardFooter>
        </Card>
    );
}
