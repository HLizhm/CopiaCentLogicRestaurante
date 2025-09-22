import { CardBody, Badge, ScrollShadow } from "@heroui/react";
import { ShoppingCart } from "lucide-react";
import EmptyState from "../EmptyState";

export default function OrderCardBody({ items = [] }) {
    return (
        <CardBody className="px-3 py-3">
            {items.length > 0 ? (
                <ScrollShadow 
                    className="w-full h-48"
                    hideScrollBar
                    size={10}
                >
                    <div className="space-y-2 pr-2">
                        {items.map((item, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between bg-default-50 rounded-lg px-3 py-2 hover:bg-default-100 transition-colors"
                            >
                                <span className="text-small text-default-700 flex-1 truncate">
                                    {item.name}
                                </span>
                                <Badge
                                    content={item.quantity}
                                    color="default"
                                    size="sm"
                                    variant="flat"
                                />
                            </div>
                        ))}
                    </div>
                </ScrollShadow>
            ) : (
                <EmptyState
                    icon={ShoppingCart}
                    title="Sin items"
                    description="No hay productos en esta orden"
                    textColor="text-default-400"
                />
            )}
        </CardBody>
    )
}