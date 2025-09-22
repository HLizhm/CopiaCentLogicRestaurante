import {
    Card,
    CardFooter,
    Divider,
} from "@heroui/react";
import OrderCardHeader from "./OrderCardHeader";
import OrderCardBody from "./OrderCardBody";
import { Button, Link } from "@heroui/react";

export default function OrderCard({ order }) {

    return (
        <Card
            className="w-full max-w-md shadow-medium hover:shadow-large transition-shadow duration-200 cursor-pointer"
        >
            <OrderCardHeader
                numberTable={order.table}
                time={order.time}
                orderNumber={order.id}
                status={order.status}
            />


            <OrderCardBody
                emptyMessage="No hay items en esta orden"
                items={order.items}
            />

            <Divider />

            <CardFooter className="pt-2 justify-end">
                <Link href={`/dashboard/active-orders/order/${order.table}/overview/${order.id}`}>
                    <Button
                        color="primary"
                        variant="flat"
                        size="md"
                        className="font-medium bg-[#5D6363] text-[#FFFFFF]"
                    >
                        Ver detalle
                    </Button>
                </Link>
            </CardFooter>
        </Card>
    );
}