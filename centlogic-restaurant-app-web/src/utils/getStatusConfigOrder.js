import {
    CheckCircle,
    AlertTriangle,
    ChefHat
} from "lucide-react";

export const getStatusConfigOrder = (status) => {
    const configs = {
        'Pedido retrasado': {
            color: 'danger',
            icon: AlertTriangle,
            variant: 'solid',
            chipColor: 'bg-[#EB4335] text-white font-medium', // Color consistente para rojo
            textColor: 'text-white'
        },
        'En preparación': {
            color: 'warning',
            icon: ChefHat,
            variant: 'solid',
            chipColor: 'bg-yellow-500', // Color consistente para amarillo
            textColor: 'text-white'
        },
        'Listo para servir': {
            color: 'success',
            icon: CheckCircle,
            variant: 'solid',
            chipColor: 'bg-[#9ED48F]', // Color consistente para verde
            textColor: 'text-[#5D6363]'
        }
    };
    return configs[status] || { 
        color: 'default', 
        icon: null, 
        variant: 'bordered',
        chipColor: 'bg-gray-500',
        textColor: 'text-white'
    };
};