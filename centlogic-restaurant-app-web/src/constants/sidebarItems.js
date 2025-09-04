import {
    Edit3,
    Table,
    Clock,
    DollarSign,
    BarChart3,
    Scissors,
    RotateCcw,
    Store,
    UserStar,
    Package,
    Users,
    LayoutDashboard
} from "lucide-react";

export const sidebarItems = [
    {
        id: 1,
        title: "Tomar orden",
        tooltipContent: "Tomar orden",
        icon: Edit3,
        linkTo: "/dashboard/take-order"
    },
    {
        id: 2,
        title: "Mesas",
        tooltipContent: "Mesas",
        icon: Table,
        linkTo: "/dashboard/tables"
    },
    {
        id: 3,
        title: "Órdenes activas",
        tooltipContent: "Órdenes activas",
        icon: Clock,
        linkTo: "/dashboard/active-orders"
    },
    {
        id: 4,
        title: "Propinas",
        tooltipContent: "Propinas",
        icon: DollarSign,
        linkTo: "/dashboard/tips-summary"
    },
    {
        id: 5,
        title: "Historial de pedidos",
        tooltipContent: "Historial de pedidos",
        icon: BarChart3,
        linkTo: "/dashboard/order-history"
    },
    {
        id: 6,
        title: "Abrir caja",
        tooltipContent: "Abrir caja",
        icon: Store,
        linkTo: "/dashboard/cash-open"
    },
    {
        id: 7,
        title: "Retiros e ingresos",
        tooltipContent: "Retiros e ingresos",
        icon: RotateCcw,
        linkTo: "/dashboard/reports"
    },
    {
        id: 8,
        title: "Corte de caja",
        tooltipContent: "Corte de caja",
        icon: Scissors,
        linkTo: "/dashboard/cash-closing",
    },
    {
        id: 10,
        title: "Gerente",
        tooltipContent: "Gerente",
        icon: UserStar,
        linkTo: "/dashboard/manager"
    },
    {
        id: 11,
        title: "Productos",
        tooltipContent: "Productos",
        icon: Package,
        linkTo: "/dashboard/products"
    },
    {
        id: 12,
        title: "Personal",
        tooltipContent: "Personal",
        icon: Users,
        linkTo: "/dashboard/staff"
    },
    {
        id: 13,
        title: "Menú",
        tooltipContent: "Menú",
        icon: LayoutDashboard,
        linkTo: "/dashboard/menu"
    }
];
