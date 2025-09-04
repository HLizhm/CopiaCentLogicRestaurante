import { Card, CardBody, CardFooter } from "@heroui/react";
import { Link } from "react-router-dom";

export default function CardItem({ id, icon: Icon, label, linkTo }) {
    return (
        <Link to={linkTo} className="aspect-square">
            <Card
                key={id}
                isPressable
                className="bg-[#5D6363] shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer p-4 border-none w-full h-full"
            >
                <CardBody className="justify-center items-center">
                    <div className="flex flex-col items-center rounded-full bg-[#9ED48F] p-4">
                        {Icon &&
                            <Icon
                                size={32}
                                className="text-white"
                            />
                        }
                    </div>
                </CardBody>
                <CardFooter className="justify-center items-center">
                    <h3
                        className="text-[#9ED48F] font-extrabold text-lg leading-tight">
                        {label}
                    </h3>
                </CardFooter>
            </Card>
        </Link>
    )
}