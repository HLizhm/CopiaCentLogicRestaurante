import { 
    Card, 
    CardBody, 
    Chip
} from "@heroui/react";
import { useState } from "react";
import { 
    Package,
    Utensils,
    Tag,
    TrendingDown,
    ArrowRight
} from "lucide-react";

export default function ProductsMenu(){
    const [hoveredCard, setHoveredCard] = useState(null);

    // Configuración de las opciones del menú - Principio 2: Relación entre el sistema y el mundo real
    const menuOptions = [
        {
            id: 'insumos',
            title: 'INSUMOS',
            description: 'Gestión de ingredientes y materiales de cocina',
            icon: Package,
            color: 'success',
            route: '/products/supplies',
            bgGradient: 'from-green-500/20 to-success/20'
        },
        {
            id: 'productos',
            title: 'PRODUCTOS',
            description: 'Catálogo completo de platos y bebidas del menú',
            icon: Utensils,
            color: 'primary',
            route: '/products/catalog',
            bgGradient: 'from-blue-500/20 to-primary/20'
        },
        {
            id: 'promociones',
            title: 'PROMOCIONES',
            description: 'Ofertas especiales y descuentos por temporada',
            icon: Tag,
            color: 'secondary',
            route: '/products/promotions',
            bgGradient: 'from-purple-500/20 to-secondary/20'
        },
        {
            id: 'baja-producto',
            title: 'BAJA DE PRODUCTO (MERMA)',
            description: 'Control de pérdidas, desperdicios y productos vencidos',
            icon: TrendingDown,
            color: 'warning',
            route: '/products/waste-management',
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
                    Gestión de Productos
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