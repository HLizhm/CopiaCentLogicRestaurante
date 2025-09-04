import {
    User,
    DollarSign,
    Package,
    Settings,
    Clock,
    TrendingUp,
    LogOut
} from "lucide-react";

export const menuItems = [
    {
        id: 1,
        title: "ADMINISTRADOR",
        icon: User,
        color: "bg-green-600 hover:bg-green-700",
        path: "/admin"
    },
    {
        id: 2,
        title: "VENTA",
        icon: DollarSign,
        color: "bg-blue-600 hover:bg-blue-700",
        path: "/sales"
    },
    {
        id: 3,
        title: "INVENTARIOS",
        icon: Package,
        color: "bg-gray-600 hover:bg-gray-700",
        path: "/inventory"
    },
    {
        id: 4,
        title: "CONFIGURACIÓN",
        icon: Settings,
        color: "bg-gray-600 hover:bg-gray-700",
        path: "/settings"
    },
    {
        id: 5,
        title: "ABRIR/CERRAR TURNO",
        icon: Clock,
        color: "bg-green-600 hover:bg-green-700",
        path: "/shift"
    },
    {
        id: 6,
        title: "INGRESOS",
        icon: TrendingUp,
        color: "bg-blue-600 hover:bg-blue-700",
        path: "/income"
    },
    {
        id: 7,
        title: "CERRAR SESIÓN",
        icon: LogOut,
        color: "bg-gray-600 hover:bg-gray-700",
        path: "/logout"
    }
];