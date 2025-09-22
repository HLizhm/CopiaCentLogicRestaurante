import { Card, CardBody, CardHeader, CardFooter, Image, Button } from "@heroui/react";
import { Plus } from "lucide-react";

export default function MenuItem({
    name = "Sin nombre",
    description = "Sin descripción",
    image = "https://heroui.com/images/hero-card-complete.jpeg",
}) {


    return (
        <Card
            className="bg-[#5D6363] border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardHeader>
                <h3 className="text-lg font-bold text-white">{name}</h3>
            </CardHeader>
            <CardBody className="py-2">
                <Image
                    className="mb-2"
                    alt={name}
                    src={image}
                    loading="lazy"
                />
                <p className="text-white text-sm leading-relaxed">
                    {description}
                </p>
            </CardBody>

            <CardFooter className="pt-2">
                <Button
                    className="w-full font-medium text-[#5A6B6D] bg-[#9ED48F] hover:bg-[#8BC77A]"
                    size="md"
                    startContent={<Plus className="size-5" />}
                >
                    Agregar al Pedido
                </Button>
            </CardFooter>
        </Card>
        

    )
}