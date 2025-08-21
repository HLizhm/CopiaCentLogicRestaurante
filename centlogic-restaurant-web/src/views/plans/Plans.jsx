import { Card, CardHeader, CardBody, CardFooter, Button } from "@heroui/react";
import { Check } from "lucide-react";

export default function Plans() {
    const plans = [
        {
            id: 1,
            name: "BÁSICO",
            price: "$250",
            color: "bg-gray-600",
            headerColor: "bg-gray-700",
            buttonColor: "bg-gray-600 hover:bg-gray-700",
            features: [
                "LOREM IPSUM LOREM IPSUM",
                "LOREM IPSUM LOREM IPSUM",
                "LOREM IPSUM LOREM IPSUM"
            ]
        },
        {
            id: 2,
            name: "ESTÁNDAR",
            price: "$250",
            color: "bg-blue-500",
            headerColor: "bg-blue-600",
            buttonColor: "bg-blue-500 hover:bg-blue-600",
            features: [
                "LOREM IPSUM LOREM IPSUM",
                "LOREM IPSUM LOREM IPSUM",
                "LOREM IPSUM LOREM IPSUM",
                "LOREM IPSUM LOREM IPSUM"
            ]
        },
        {
            id: 3,
            name: "PREMIUM",
            price: "$250",
            color: "bg-purple-500",
            headerColor: "bg-purple-600",
            buttonColor: "bg-purple-500 hover:bg-purple-600",
            features: [
                "LOREM IPSUM LOREM IPSUM",
                "LOREM IPSUM LOREM IPSUM",
                "LOREM IPSUM LOREM IPSUM",
                "LOREM IPSUM LOREM IPSUM",
                "LOREM IPSUM LOREM IPSUM"
            ]
        },
        {
            id: 4,
            name: "PLATINO",
            price: "$250",
            color: "bg-green-500",
            headerColor: "bg-green-600",
            buttonColor: "bg-green-500 hover:bg-green-600",
            features: [
                "LOREM IPSUM LOREM IPSUM",
                "LOREM IPSUM LOREM IPSUM",
                "LOREM IPSUM LOREM IPSUM",
                "LOREM IPSUM LOREM IPSUM",
                "LOREM IPSUM LOREM IPSUM",
                "LOREM IPSUM LOREM IPSUM"
            ]
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-12 px-4">
            {/* Header */}
            <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-800 mb-4">
                    ELIGE TU PLAN PARA CONTINUAR
                </h1>
            </div>

            {/* Plans Grid */}
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {plans.map((plan) => (
                        <Card
                            key={plan.id}
                            className="border-none shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 bg-white overflow-hidden"
                        >
                            {/* Header with plan name */}
                            <CardHeader className={`${plan.headerColor} p-0`}>
                                <div className="w-full text-center py-4 relative">
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                                    <h3 className="text-white font-bold text-xl relative z-10">
                                        {plan.name}
                                    </h3>
                                    {/* Decorative arrow */}
                                    <div className={`absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[20px] border-r-[20px] border-t-[20px] border-l-transparent border-r-transparent border-t-current ${plan.color}`}></div>
                                </div>
                            </CardHeader>

                            <CardBody className="p-6 pt-8">
                                {/* Price */}
                                <div className="text-center mb-6">
                                    <span className="text-3xl font-bold text-gray-800">
                                        {plan.price}
                                    </span>
                                </div>

                                {/* Features */}
                                <div className="space-y-3">
                                    {plan.features.map((feature, index) => (
                                        <div key={index} className="flex items-start space-x-2">
                                            <Check
                                                size={16}
                                                className="text-green-500 mt-1 flex-shrink-0"
                                            />
                                            <span className="text-gray-600 text-sm leading-relaxed">
                                                {feature}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </CardBody>

                            <CardFooter className="p-6 pt-0">
                                <Button
                                    className={`w-full ${plan.buttonColor} text-white font-bold py-3 rounded-lg transition-all duration-300`}
                                    size="lg"
                                >
                                    SUSCRIBIRSE
                                </Button>
                            </CardFooter>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}