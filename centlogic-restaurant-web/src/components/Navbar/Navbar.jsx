import {
    Button,
    Input,
    Avatar,
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
    DropdownItem,
    Badge,
    Chip,
    Tooltip
} from "@heroui/react";
import {
    Search,
    Bell,
    Settings,
    User,
    LogOut,
    Menu,
    ChefHat,
    Clock,
    TrendingUp,
    Users,
    CreditCard,
    HelpCircle,
    Edit3,
    Receipt,
    X
} from "lucide-react";

export default function Navbar({ isCollapsed, onToggleSidebar }) {
    // Simulación de notificaciones para restaurante
    const notifications = [
        { id: 1, title: "Nueva orden - Mesa 15", time: "Hace 2 min", type: "success" },
        { id: 2, title: "Pedido listo para entregar - Mesa 8", time: "Hace 5 min", type: "warning" },
        { id: 3, title: "Reservación confirmada - 19:30", time: "Hace 10 min", type: "info" }
    ];

    const quickActions = [
        { id: 1, title: "Tomar orden", icon: Edit3, color: "success" },
        { id: 2, title: "Ver mesas", icon: Users, color: "primary" },
        { id: 3, title: "Órdenes activas", icon: Clock, color: "warning" },
        { id: 4, title: "Caja", icon: CreditCard, color: "secondary" }
    ];

    return (
        <header className="bg-white border-b border-orange-200 shadow-sm sticky top-0 z-40">
            <div className="px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Lado izquierdo - Toggle y Brand */}
                    <div className="flex items-center space-x-6">
                        {/* Toggle sidebar button */}
                        <Tooltip content={isCollapsed ? "Expandir menú" : "Contraer menú"} placement="bottom">
                            <Button
                                variant="light"
                                isIconOnly
                                onPress={onToggleSidebar}
                                className="text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                            >
                                {isCollapsed ? <Menu size={20} /> : <X size={20} />}
                            </Button>
                        </Tooltip>

                        {/* Breadcrumb contextual */}
                        <div className="hidden lg:flex items-center space-x-2 text-sm text-gray-500">
                            <span>Panel</span>
                            <span>/</span>
                            <span className="text-orange-600 font-medium">Dashboard Principal</span>
                        </div>
                    </div>

                    {/* Centro - Barra de búsqueda */}
                    <div className="hidden md:flex flex-1 max-w-md mx-8">
                        <Input
                            placeholder="Buscar órdenes, mesas, productos..."
                            startContent={<Search className="text-gray-400" size={18} />}
                            variant="bordered"
                            className="w-full"
                            classNames={{
                                input: "text-sm",
                                inputWrapper: "border-gray-300 hover:border-orange-400 focus-within:border-orange-500"
                            }}
                        />
                    </div>

                    {/* Lado derecho - Acciones rápidas y usuario */}
                    <div className="flex items-center space-x-4">
                        {/* Acciones rápidas */}
                        <div className="hidden xl:flex items-center space-x-2">
                            {quickActions.map((action) => {
                                const IconComponent = action.icon;
                                return (
                                    <Tooltip key={action.id} content={action.title} placement="bottom">
                                        <Button
                                            variant="light"
                                            isIconOnly
                                            className="text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                                        >
                                            <IconComponent size={18} />
                                        </Button>
                                    </Tooltip>
                                );
                            })}
                        </div>

                        {/* Separador */}
                        <div className="hidden xl:block w-px h-6 bg-gray-300"></div>

                        {/* Estado del restaurante */}
                        <div className="hidden lg:flex items-center space-x-2">
                            <Chip size="sm" color="success" variant="dot">
                                Restaurante abierto
                            </Chip>
                            <span className="text-xs text-gray-500">12 mesas activas</span>
                        </div>

                        {/* Notificaciones */}
                        <Dropdown placement="bottom-end">
                            <DropdownTrigger>
                                <Badge content="3" color="danger" size="sm">
                                    <Button
                                        variant="light"
                                        isIconOnly
                                        className="text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                                    >
                                        <Bell size={20} />
                                    </Button>
                                </Badge>
                            </DropdownTrigger>
                            <DropdownMenu
                                aria-label="Notificaciones"
                                className="w-80"
                                closeOnSelect={false}
                            >
                                <DropdownItem key="header" className="h-auto p-3 bg-orange-50">
                                    <div className="flex justify-between items-center">
                                        <h4 className="font-semibold text-gray-800">Notificaciones</h4>
                                        <Button size="sm" variant="light" className="text-orange-600 text-xs">
                                            Marcar como leídas
                                        </Button>
                                    </div>
                                </DropdownItem>
                                {notifications.map((notification) => (
                                    <DropdownItem key={notification.id} className="h-auto p-3 border-b">
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium text-gray-800">
                                                {notification.title}
                                            </p>
                                            <p className="text-xs text-gray-500">{notification.time}</p>
                                        </div>
                                    </DropdownItem>
                                ))}
                                <DropdownItem key="all" className="text-center text-orange-600 font-medium">
                                    Ver todas las notificaciones
                                </DropdownItem>
                            </DropdownMenu>
                        </Dropdown>

                        {/* Configuración */}
                        <Tooltip content="Configuración" placement="bottom">
                            <Button
                                variant="light"
                                isIconOnly
                                className="text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                            >
                                <Settings size={20} />
                            </Button>
                        </Tooltip>

                        {/* Ayuda */}
                        <Tooltip content="Ayuda y soporte" placement="bottom">
                            <Button
                                variant="light"
                                isIconOnly
                                className="text-gray-600 hover:text-orange-600 hover:bg-orange-50"
                            >
                                <HelpCircle size={20} />
                            </Button>
                        </Tooltip>

                        {/* Separador */}
                        <div className="w-px h-6 bg-gray-300"></div>

                        {/* Usuario */}
                        <Dropdown placement="bottom-end">
                            <DropdownTrigger>
                                <div className="flex items-center space-x-3 cursor-pointer hover:bg-orange-50 rounded-lg p-2 transition-colors">
                                    <Avatar
                                        isBordered
                                        color="warning"
                                        size="sm"
                                        src="https://i.pravatar.cc/150?u=admin"
                                        className="hover:scale-110 transition-transform"
                                    />
                                    <div className="hidden md:block text-left">
                                        <p className="text-sm font-semibold text-gray-800">Sebastián</p>
                                        <p className="text-xs text-gray-500">Mesero #12</p>
                                    </div>
                                </div>
                            </DropdownTrigger>
                            <DropdownMenu aria-label="Opciones de usuario">
                                <DropdownItem key="profile" startContent={<User size={16} />}>
                                    Mi perfil
                                </DropdownItem>
                                <DropdownItem key="settings" startContent={<Settings size={16} />}>
                                    Configuración de cuenta
                                </DropdownItem>
                                <DropdownItem key="help" startContent={<HelpCircle size={16} />}>
                                    Ayuda y soporte
                                </DropdownItem>
                                <DropdownItem
                                    key="logout"
                                    className="text-danger"
                                    color="danger"
                                    startContent={<LogOut size={16} />}
                                >
                                    Cerrar sesión
                                </DropdownItem>
                            </DropdownMenu>
                        </Dropdown>
                    </div>
                </div>

                {/* Barra de búsqueda móvil */}
                <div className="md:hidden mt-4">
                    <Input
                        placeholder="Buscar..."
                        startContent={<Search className="text-gray-400" size={18} />}
                        variant="bordered"
                        className="w-full"
                    />
                </div>

                {/* Indicador de estado del sistema */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-orange-500 to-red-500"></div>
            </div>
        </header>
    );
}
