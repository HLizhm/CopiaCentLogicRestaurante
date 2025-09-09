import { Card, CardBody, CardFooter, Button, Chip, CardHeader } from "@heroui/react";
import { X } from "lucide-react";
export default function OrderItem({ nameItem, quantity, totalPricePerItem, totalPriceAllItems, ingredients = [], notes, key }) {
    return (
        <Card key={key} className="bg-[#4A5050] border-none">
            <CardHeader className="pb-2">
                <div className="flex-1">
                    <h3 className="font-semibold text-sm text-white">{nameItem}</h3>
                    <div className="flex items-center gap-2 mt-1">
                        <Chip
                            size="sm"
                            variant="flat"
                            className="bg-[#6B7575] text-white text-xs"
                        >
                            Cant: {quantity}
                        </Chip>
                        <span className="text-[#9ED48F] font-medium text-sm">
                            {totalPricePerItem}
                        </span>
                    </div>
                </div>
                <Button
                    isIconOnly
                    size="sm"
                    variant="light"
                    className="text-red-400 hover:bg-red-400/20"
                >
                    <X className="size-4" />
                </Button>
            </CardHeader>
            {((ingredients && ingredients.length > 0) || notes) && (
                <CardBody className="py-1 px-3">
                    {ingredients && ingredients.length > 0 && (
                        <div className="text-xs text-gray-300">
                            <span className="font-medium">Ingredientes: </span>
                            <span>{ingredients.join(', ')}</span>
                        </div>
                    )}
                    {notes && (
                        <div className="text-xs text-gray-300">
                            <span className="font-medium">Notas: </span>
                            <span>{notes}</span>
                        </div>
                    )}
                </CardBody>
            )}
            <CardFooter className="flex justify-between items-center pt-2">
                <div className="flex items-center gap-2">
                    <Button
                        isIconOnly
                        size="sm"
                        variant="flat"
                        className="bg-[#6B7575] text-white min-w-6 h-6"
                    >
                        -
                    </Button>
                    <span className="text-sm font-medium w-8 text-center text-white">
                        {quantity}
                    </span>
                    <Button
                        isIconOnly
                        size="sm"
                        variant="flat"
                        className="bg-[#6B7575] text-white min-w-6 h-6"
                    >
                        +
                    </Button>
                </div>
                <span className="font-semibold text-[#9ED48F]">
                    {totalPriceAllItems}
                </span>
            </CardFooter>
        </Card>
    )
}