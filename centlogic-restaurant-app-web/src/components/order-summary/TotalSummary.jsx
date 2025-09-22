import { Button, Divider } from "@heroui/react";
export default function TotalSummary({ subtotal, taxes, total, itemsCount }) {
    return (
        <div className="flex flex-col gap-y-3 w-full">
            <div className="flex justify-between text-sm">
                <span className="text-gray-300">Subtotal</span>
                <span>{subtotal}</span>
            </div>
            <div className="flex justify-between text-sm">
                <span className="text-gray-300">Impuestos (16%)</span>
                <span>{taxes}</span>
            </div>
            <Divider className="bg-gray-400" />
            <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span className="text-[#9ED48F]">{total}</span>
            </div>

            {itemsCount > 0 && (
                <Button
                    className="w-full mt-4 bg-[#9ED48F] text-[#5A6B6D] font-semibold"
                    size="lg"
                >
                    Procesar Pedido
                </Button>
            )}
        </div>
    )
}