import { Button, Card, CardBody, CardHeader } from "@heroui/react";
import { Check } from "lucide-react";

export default function CardWithPlan({ plan }) {
    return (
        <Card className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 max-w-xs mx-auto overflow-hidden">
            {/* Header con el nombre del plan */}
            <CardHeader className="bg-white px-6 pt-6 pb-2">
                <div className="text-start w-full">
                    <h2 className="text-[#5D6363] text-xl font-bold mb-2">
                        {plan.name}
                    </h2>
                </div>
            </CardHeader>

            <CardBody className="px-6 py-4">
                <div className="text-center mb-6">
                    <div className="flex items-baseline justify-center">
                        <span className="text-4xl font-bold text-[#5D6363]">
                            {plan.price}
                        </span>
                        <span className="text-[#5D6363] text-sm ml-1">/mes</span>
                    </div>
                    <p className="text-[#5D6363] text-sm mt-1">Suscripción {plan.subscriptionType}</p>
                </div>

                <div className="mb-8">
                    <Button
                        className="w-full bg-[#5D6363] text-[#9ED48F] font-bold py-3 rounded-lg transition-colors duration-200"
                        size="lg"
                    >
                        Suscribirse
                    </Button>
                </div>

                <div className="space-y-3">
                    {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-3">
                            <div className="flex-shrink-0">
                                <div className="w-5 h-5 bg-[#9ED48F] rounded-full flex items-center justify-center">
                                    <Check size={12} className="text-white" />
                                </div>
                            </div>
                            <span className="text-[#5D6363] text-sm font-medium">
                                {feature}
                            </span>
                        </div>
                    ))}
                </div>
            </CardBody>
        </Card>
    )
}