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
    StepBack,
    Menu as MenuIcon,
    Settings,
    Users
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../contexts/authContext";

export default function Sidebar({ isCollapsed }) {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();

    const menuItems = [
        {
            id: 1,
            title: "Tomar orden",
            icon: Edit3,
            path: "/order-taking",
            category: "orders",
            allowedRoles: ["owner", "gerente", "mesero", "cajero"]
        },
        {
            id: 2,
            title: "Órdenes activas",
            icon: Clock,
            path: "/active-orders",
            category: "orders",
            allowedRoles: ["owner", "gerente", "mesero", "cajero"]
        },
        {
            id: 3,
            title: "Gestión de Mesas",
            icon: Table,
            path: "/table-management",
            category: "operations",
            allowedRoles: ["owner", "gerente", "mesero"]
        },
        {
            id: 4,
            title: "Menú",
            icon: MenuIcon,
            path: "/menu",
            category: "management",
            allowedRoles: ["owner", "gerente", "mesero", "cajero"]
        },
        {
            id: 5,
            title: "Gestión de Menú",
            icon: Settings,
            path: "/menu-management",
            category: "management",
            allowedRoles: ["owner", "gerente"]
        },
        {
            id: 6,
            title: "Personal",
            icon: Users,
            path: "/staff-management",
            category: "management",
            allowedRoles: ["owner", "gerente"]
        },
        {
            id: 7,
            title: "Historial de pedidos",
            icon: BarChart3,
            path: "/order-history",
            category: "reports",
            allowedRoles: ["owner", "gerente", "cajero"]
        },
        {
            id: 8,
            title: "Propinas",
            icon: DollarSign,
            path: "/tips",
            category: "finance",
            allowedRoles: ["owner", "gerente", "cajero"]
        },
        {
            id: 9,
            title: "Abrir caja",
            icon: Store,
            path: "/cash-register",
            category: "finance",
            allowedRoles: ["owner", "gerente", "cajero"]
        },
        {
            id: 10,
            title: "Retiros e ingresos",
            icon: RotateCcw,
            path: "/cash-movements",
            category: "finance",
            allowedRoles: ["owner", "gerente", "cajero"]
        },
        {
            id: 11,
            title: "Corte de caja",
            icon: Scissors,
            path: "/closing-report",
            category: "finance",
            allowedRoles: ["owner", "gerente", "cajero"]
        },
    ];

    const getCategoryTitle = (category) => {
        const titles = {
            orders: "Pedidos",
            operations: "Operaciones",
            management: "Gestión",
            finance: "Finanzas",
            reports: "Reportes"
        };
        return titles[category] || "";
    };

    // Filtrar items según el rol del usuario
    const filteredItems = menuItems.filter(item => 
        user && item.allowedRoles.includes(user.role)
    );

    const groupedItems = filteredItems.reduce((acc, item) => {
        if (!acc[item.category]) {
            acc[item.category] = [];
        }
        acc[item.category].push(item);
        return acc;
    }, {});

    const handleNavigation = (path) => {
        navigate(path);
    };

    return (
        <div className="w-full bg-gradient-to-b from-orange-50 to-orange-100 min-h-screen flex flex-col shadow-2xl border-r border-orange-200">
            {/* Header con branding del restaurante */}
            <div className="bg-gradient-to-r from-orange-600 to-red-600 p-4 border-b border-orange-300">
                <div className="flex items-center justify-center">
                    <div className={`flex items-center ${isCollapsed ? 'flex-col' : 'space-x-2'}`}>
                        <ChefHat className="text-white" size={24} />
                        {!isCollapsed && (
                            <div>
                                <h2 className="text-white font-bold text-lg">CentLogic</h2>
                                <p className="text-orange-100 text-xs">Sistema de restaurante</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Información del usuario */}
            {!isCollapsed && user && (
                <div className="bg-white border-t border-orange-200 p-4">
                    <div className="bg-gradient-to-r from-orange-100 to-red-100 rounded-lg p-3">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-medium text-gray-600">Usuario</p>
                                <p className="text-sm font-bold text-gray-800">{user.name}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-xs font-medium text-gray-600">Rol</p>
                                <Chip size="sm" color="warning" variant="flat">
                                    {user.role}
                                </Chip>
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
                                const isActive = location.pathname === item.path;

                                return (
                                    <li key={item.id}>
                                        {isCollapsed ? (
                                            <Tooltip content={item.title} placement="right" delay={300}>
                                                <Button
                                                    variant="light"
                                                    isIconOnly
                                                    onPress={() => handleNavigation(item.path)}
                                                    className={`
                                                        w-full h-12 rounded-xl font-medium relative
                                                        ${isActive
                                                            ? 'bg-orange-500 text-white shadow-lg border-2 border-orange-300'
                                                            : 'text-gray-700 hover:bg-orange-200 hover:text-orange-800 hover:shadow-md'
                                                        }
                                                        transition-all duration-200 transform hover:scale-[1.02]
                                                    `}
                                                >
                                                    <IconComponent size={18} />
                                                </Button>
                                            </Tooltip>
                                        ) : (
                                            <Button
                                                variant="light"
                                                startContent={<IconComponent size={18} />}
                                                onPress={() => handleNavigation(item.path)}
                                                className={`
                                                    w-full justify-start px-4 py-3 h-12 rounded-xl font-medium
                                                    ${isActive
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
