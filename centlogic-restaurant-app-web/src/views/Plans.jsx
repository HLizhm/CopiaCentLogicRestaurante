import { plans } from '../constants/plans';
import CardWithPlan from '../components/PlanCard';
export default function Plans() {

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 py-12 px-4">
            <h1 className="text-4xl font-bold text-[#5D6363] mb-2">
                Lista de planes disponibles
            </h1>
            <p className="text-[#5D6363] mb-10 text-md font-medium">
                Elige el plan que mejor se adapte a las necesidades de tu restaurante.
            </p>

            <div className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {plans.map((plan) => (
                    <CardWithPlan key={plan.id} plan={plan} />
                ))}
            </div>
        </div>
    );
}
