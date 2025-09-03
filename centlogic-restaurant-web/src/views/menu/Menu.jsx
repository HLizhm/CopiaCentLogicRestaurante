import { Card, CardBody } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import {
    User,
    DollarSign,
    Package,
    Settings,
    Clock,
    TrendingUp,
    LogOut,
    ChefHat,
    ShoppingCart
} from "lucide-react";

export default function Menu() {
    const navigate = useNavigate();

    const menuItems = [
        {
            id: 1,
            title: "ADMINISTRADOR",
            icon: User,
            color: "bg-green-600 hover:bg-green-700",
            path: "/admin"
        },
        {
            id: 2,
            title: "GESTIÓN DE MENÚ",
            icon: ChefHat,
            color: "bg-orange-600 hover:bg-orange-700",
            path: "/menu-management"
        },
        {
            id: 3,
            title: "TOMAR PEDIDOS",
            icon: ShoppingCart,
            color: "bg-blue-600 hover:bg-blue-700",
            path: "/orders"
        },
        {
            id: 4,
            title: "VENTA",
            icon: DollarSign,
            color: "bg-blue-600 hover:bg-blue-700",
            path: "/sales"
        },
        {
            id: 5,
            title: "INVENTARIOS",
            icon: Package,
            color: "bg-gray-600 hover:bg-gray-700",
            path: "/inventory"
        },
        {
            id: 6,
            title: "CONFIGURACIÓN",
            icon: Settings,
            color: "bg-gray-600 hover:bg-gray-700",
            path: "/settings"
        },
        {
            id: 7,
            title: "ABRIR/CERRAR TURNO",
            icon: Clock,
            color: "bg-green-600 hover:bg-green-700",
            path: "/shift"
        },
        {
            id: 8,
            title: "INGRESOS",
            icon: TrendingUp,
            color: "bg-blue-600 hover:bg-blue-700",
            path: "/income"
        },
        {
            id: 9,
            title: "CERRAR SESIÓN",
            icon: LogOut,
            color: "bg-gray-600 hover:bg-gray-700",
            path: "/logout"
        }
    ];

    const handleCardClick = (path) => {
        if (path === "/logout") {
            // Aquí iría la lógica de logout
            navigate("/auth/login");
        } else if (path === "/orders") {
            // Redirigir a pedidos activos
            navigate("/active-orders");
        } else {
            navigate(path);
        }
    };

    return (
        <div className="min-h-screen p-8" style={{
            backgroundImage: "url('data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f97316' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')"
        }}>
            {/* Menu Grid */}
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {menuItems.map((item) => {
                        const IconComponent = item.icon;
                        return (
                            <Card
                                key={item.id}
                                isPressable
                                className={`${item.color} border-none shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer`}
                                onPress={() => handleCardClick(item.path)}
                            >
                                <CardBody className="p-8 text-center">
                                    <div className="flex flex-col items-center space-y-4">
                                        <div className="p-4 bg-white/20 rounded-full">
                                            <IconComponent
                                                size={32}
                                                className="text-white"
                                            />
                                        </div>
                                        <h3 className="text-white font-bold text-lg leading-tight">
                                            {item.title}
                                        </h3>
                                    </div>
                                </CardBody>
                            </Card>
                        );
                    })}
                </div>
            </div>

            {/* Footer */}
            <div className="text-center mt-12">
                <p className="text-orange-200/70 text-sm">
                    Sistema de Gestión de Restaurante - CentLogic
                </p>
            </div>
        </div>
    );
}