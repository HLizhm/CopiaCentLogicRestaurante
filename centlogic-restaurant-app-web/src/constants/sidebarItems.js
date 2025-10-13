import {
    Edit3,
    Clock,
    DollarSign,
    BarChart3,
    Store,
    UserStar,
    Package,
    Users,
    FilePen,
    Settings,
    CreditCardIcon,
    Tags,
    FileUser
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
        title: "Órdenes activas",
        tooltipContent: "Órdenes activas",
        icon: Clock,
        linkTo: "/dashboard/active-orders"
    },
    {
        id: 3,
        title: "Propinas",
        tooltipContent: "Propinas",
        icon: DollarSign,
        linkTo: "/dashboard/tips-summary"
    },
    {
        id: 4,
        title: "Historial de pedidos",
        tooltipContent: "Historial de pedidos",
        icon: BarChart3,
        linkTo: "/dashboard/order-history"
    },
    {
        id: 5,
        title: "Caja",
        tooltipContent: "Caja",
        icon: Store,
        linkTo: "/dashboard/cashier"
    },
    {
        id: 6,
        title: "Reportes",
        tooltipContent: "Reportes",
        icon: FilePen,
        linkTo: "/dashboard/reports"
    },
    {
        id: 7,
        title: "Gerente",
        tooltipContent: "Gerente",
        icon: UserStar,
        linkTo: "/dashboard/manager"
    },
    {
        id: 8,
        title: "Productos",
        tooltipContent: "Productos",
        icon: Package,
        linkTo: "/dashboard/products"
    },
    {
        id: 9,
        title: "Personal",
        tooltipContent: "Personal",
        icon: Users,
        linkTo: "/dashboard/staff"
    },
    {
        id: 10,
        title: "Pagos",
        tooltipContent: "Historial de pagos",
        icon: CreditCardIcon,
        linkTo: "/dashboard/payments-history"
    },
    {
        id: 11,
        title: "Tickets",
        tooltipContent: "Historial de tickets",
        icon: Tags,
        linkTo: "/dashboard/tickets"
    },
    {
        id: 12,
        title: "Suscripciones",
        tooltipContent: "Suscripciones",
        icon: FileUser,
        linkTo: "/dashboard/subscriptions"
    },
    {
        id: 13,
        title: "Configuración",
        tooltipContent: "Configuración del restaurante",
        icon: Settings,
        linkTo: "/dashboard/restaurant-settings"
    }
];
