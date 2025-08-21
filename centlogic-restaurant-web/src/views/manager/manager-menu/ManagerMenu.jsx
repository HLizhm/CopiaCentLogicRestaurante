import { 
    Card, 
    CardBody, 
    Button, 
    Chip
} from "@heroui/react";
import { useState } from "react";
import { 
    Receipt,
    BarChart3,
    Mail,
    CreditCard,
    ArrowRight
} from "lucide-react";

export default function ManagerMenu(){
    const [hoveredCard, setHoveredCard] = useState(null);

    // Configuración de las opciones del menú - Principio 2: Relación entre el sistema y el mundo real
    const menuOptions = [
        {
            id: 'facturas',
            title: 'FACTURAS',
            description: 'Gestión completa de facturación y documentos fiscales',
            icon: Receipt,
            color: 'primary',
            route: '/manager/facturas',
            bgGradient: 'from-blue-500/20 to-primary/20'
        },
        {
            id: 'ingresos-egresos',
            title: 'INGRESOS Y EGRESOS',
            description: 'Control financiero y análisis de flujo de efectivo',
            icon: BarChart3,
            color: 'success',
            route: '/manager/ingresos-egresos',
            bgGradient: 'from-green-500/20 to-success/20'
        },
        {
            id: 'correos',
            title: 'CORREOS ASOCIADOS',
            description: 'Gestión de comunicaciones y marketing por email',
            icon: Mail,
            color: 'secondary',
            route: '/manager/correos',
            bgGradient: 'from-purple-500/20 to-secondary/20'
        },
        {
            id: 'formas-pago',
            title: 'FORMAS DE PAGO',
            description: 'Configuración y análisis de métodos de pago',
            icon: CreditCard,
            color: 'warning',
            route: '/manager/formas-pago',
            bgGradient: 'from-yellow-500/20 to-warning/20'
        }
    ];

    // Manejo de navegación - Principio 3: Control del usuario y libertad
    const handleOptionClick = (option) => {
        // navigate(option.route); // Descomenta cuando tengas las rutas configuradas
        console.log(`Navegando a: ${option.route}`);
    };

    return (
        <div className="p-6 max-w-6xl mx-auto min-h-screen">
            {/* Header simple - Principio 1: Visibilidad del estado del sistema */}
            <div className="mb-8 text-start">
                <h1 className="text-3xl font-bold text-foreground mb-2">
                    Panel de Gestión
                </h1>
                <p className="text-default-500">
                    Selecciona una opción para continuar
                </p>
            </div>

            {/* Menú principal de opciones - Principio 6: Reconocer en lugar de recordar */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {menuOptions.map((option) => (
                    <Card 
                        key={option.id}
                        className={`group cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-xl border-0 bg-gradient-to-br ${option.bgGradient} backdrop-blur-sm`}
                        isPressable
                        onPress={() => handleOptionClick(option)}
                        onMouseEnter={() => setHoveredCard(option.id)}
                        onMouseLeave={() => setHoveredCard(null)}
                    >
                        <CardBody className="p-8">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-6">
                                    <div className={`p-4 rounded-2xl bg-${option.color}/20 group-hover:bg-${option.color}/30 transition-colors`}>
                                        <option.icon 
                                            size={40} 
                                            className={`text-${option.color} group-hover:scale-110 transition-transform`}
                                        />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold text-foreground group-hover:text-foreground/90 mb-2">
                                            {option.title}
                                        </h3>
                                        <p className="text-default-600 max-w-xs leading-relaxed">
                                            {option.description}
                                        </p>
                                        <Chip 
                                            color={option.color} 
                                            variant="flat" 
                                            size="sm"
                                            className="mt-3"
                                        >
                                            Acceder
                                        </Chip>
                                    </div>
                                </div>
                                <div className={`transition-all duration-300 ${hoveredCard === option.id ? 'translate-x-2' : ''}`}>
                                    <ArrowRight 
                                        size={24} 
                                        className={`text-${option.color} opacity-60 group-hover:opacity-100`}
                                    />
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                ))}
            </div>
        </div>
    );
}