import {
    Button,
    Chip,
    Divider,
    Tooltip,
    Badge
} from "@heroui/react";
import {
    Edit3,
    Table,
    Clock,
    DollarSign,
    BarChart3,
    Scissors,
    RotateCcw,
    ChefHat,
    Store,
    StepBack
} from "lucide-react";

export default function Sidebar({ isCollapsed }) {
    const menuItems = [
        {
            id: 1,
            title: "Tomar orden",
            icon: Edit3,
            isActive: false,
            category: "orders"
        },
        {
            id: 2,
            title: "Mesas",
            icon: Table,
            isActive: false,
            category: "orders"
        },
        {
            id: 3,
            title: "Órdenes activas",
            icon: Clock,
            isActive: false,
            category: "orders",
            badge: "3"
        },
        {
            id: 4,
            title: "Propinas",
            icon: DollarSign,
            isActive: false,
            category: "finance"
        },
        {
            id: 5,
            title: "Historial de pedidos",
            icon: BarChart3,
            isActive: false,
            category: "reports"
        },
        {
            id: 6,
            title: "Abrir caja",
            icon: Store,
            isActive: false,
            category: "finance"
        },
        {
            id: 7,
            title: "Retiros e ingresos",
            icon: RotateCcw,
            isActive: false,
            category: "finance"
        },
        {
            id: 8,
            title: "Corte de caja",
            icon: Scissors,
            isActive: true,
            isHighlighted: true,
            category: "finance"
        },
        {
            id: 9,
            title: "Regresar al menú",
            icon: StepBack,
            isActive: false,
            isHighlighted: false,
            category: "Navegación"
        },
    ];

    const getCategoryTitle = (category) => {
        const titles = {
            orders: "Pedidos",
            finance: "Finanzas",
            reports: "Reportes",
            navigation: "Navegación"
        };
        return titles[category] || "";
    };

    const groupedItems = menuItems.reduce((acc, item) => {
        if (!acc[item.category]) {
            acc[item.category] = [];
        }
        acc[item.category].push(item);
        return acc;
    }, {});

    return (
        <div className="w-full bg-gradient-to-b from-orange-50 to-orange-100 min-h-screen flex flex-col shadow-2xl border-r border-orange-200">
            {/* Header con branding del restaurante */}
            <div className="bg-gradient-to-r from-orange-600 to-red-600 p-4 border-b border-orange-300">
                <div className="flex items-center justify-center">
                    <div className={`flex items-center ${isCollapsed ? 'flex-col' : 'space-x-2'}`}>
                        <ChefHat className="text-white" size={24} />
                        {!isCollapsed && (
                            <div>
                                <h2 className="text-white font-bold text-lg">RestaurantePOS</h2>
                                <p className="text-orange-100 text-xs">Sistema de gestión</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Información del turno */}
            {!isCollapsed && (
                <div className="bg-white border-t border-orange-200 p-4">
                    <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium text-gray-600">Turno actual</p>
                                <p className="text-sm font-bold text-gray-800">08:00 - 16:00</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-medium text-gray-600">Mesa asignada</p>
                                <p className="text-sm font-bold text-gray-800">Zona A</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Lista de navegación organizada por categorías */}
            <nav className="flex-1 py-4 px-2 overflow-y-auto">
                {Object.entries(groupedItems).map(([category, items]) => (
                    <div key={category} className="mb-6">
                        {!isCollapsed && (
                            <div className="px-2 mb-3">
                                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                                    {getCategoryTitle(category)}
                                </h3>
                                <Divider className="mt-1" />
                            </div>
                        )}

                        <ul className="space-y-1">
                            {items.map((item) => {
                                const IconComponent = item.icon;

                                return (
                                    <li key={item.id}>
                                        {isCollapsed ? (
                                            <Tooltip content={item.title} placement="right" delay={300}>
                                                <Button
                                                    variant="light"
                                                    isIconOnly
                                                    className={`
                                                        w-full h-12 rounded-xl font-medium relative
                                                        ${item.isHighlighted
                                                            ? 'bg-orange-500 text-white shadow-lg border-2 border-orange-300'
                                                            : 'text-gray-700 hover:bg-orange-200 hover:text-orange-800 hover:shadow-md'
                                                        }
                                                        transition-all duration-200 transform hover:scale-[1.02]
                                                    `}
                                                >
                                                    <IconComponent size={18} />
                                                    {item.badge && (
                                                        <Badge
                                                            content={item.badge}
                                                            color="danger"
                                                            size="sm"
                                                            className="absolute -top-1 -right-1"
                                                        />
                                                    )}
                                                </Button>
                                            </Tooltip>
                                        ) : (
                                            <Button
                                                variant="light"
                                                startContent={<IconComponent size={18} />}
                                                endContent={item.badge && (
                                                    <Chip size="sm" color="danger" variant="flat">
                                                        {item.badge}
                                                    </Chip>
                                                )}
                                                className={`
                                                    w-full justify-start px-4 py-3 h-12 rounded-xl font-medium
                                                    ${item.isHighlighted
                                                        ? 'bg-orange-500 text-white shadow-lg border-2 border-orange-300'
                                                        : 'text-gray-700 hover:bg-orange-200 hover:text-orange-800 hover:shadow-md'
                                                    }
                                                    transition-all duration-200 transform hover:scale-[1.02]
                                                `}
                                            >
                                                {item.title}
                                            </Button>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </nav>
        </div>
    );
}
