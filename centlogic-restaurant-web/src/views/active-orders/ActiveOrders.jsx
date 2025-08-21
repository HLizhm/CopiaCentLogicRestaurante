import { 
    Card, 
    CardBody, 
    CardHeader, 
    Button, 
    Chip, 
    Progress,
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
    DropdownItem,
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    useDisclosure,
    Tooltip,
    Badge,
    Divider,
    Input
} from "@heroui/react";
import { useState } from "react";
import { 
    Clock, 
    AlertTriangle, 
    CheckCircle, 
    MoreVertical, 
    Search,
    Filter,
    Bell,
    Users,
    Timer,
    ChefHat,
    Eye
} from "lucide-react";

export default function ActiveOrders() {
    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");

    // Mock data - mejorada con más información para mejor usabilidad
    const orders = [
        {
            id: 50,
            tableNumber: 1,
            waitNumber: 12,
            registeredTime: "1:55PM",
            status: "delayed", // delayed, preparing, ready
            items: [
                { name: "Frappe Moka s/c9 L/D", quantity: 1, notes: "" },
                { name: "Orden Tacos Pastor", quantity: 3, notes: "Sin cebolla" },
                { name: "Torta Pastor", quantity: 1, notes: "Sin cebolla" }
            ],
            totalItems: 5,
            estimatedTime: 25,
            actualTime: 30,
            priority: "high"
        },
        {
            id: 51,
            tableNumber: 2,
            waitNumber: 13,
            registeredTime: "2:10PM",
            status: "preparing",
            items: [
                { name: "Frappe Moka s/c9 L/D", quantity: 1, notes: "" },
                { name: "Orden Tacos Pastor", quantity: 2, notes: "Sin cebolla" },
                { name: "Torta Pastor", quantity: 1, notes: "Sin cebolla" }
            ],
            totalItems: 4,
            estimatedTime: 15,
            actualTime: 10,
            priority: "normal"
        },
        {
            id: 52,
            tableNumber: 3,
            waitNumber: 14,
            registeredTime: "2:15PM",
            status: "ready",
            items: [
                { name: "Frappe Moka s/c9 L/D", quantity: 1, notes: "" },
                { name: "Orden Tacos Pastor", quantity: 3, notes: "Sin cebolla" },
                { name: "Torta Pastor", quantity: 2, notes: "Sin cebolla" }
            ],
            totalItems: 6,
            estimatedTime: 20,
            actualTime: 18,
            priority: "normal"
        }
    ];

    const getStatusConfig = (status, actualTime, estimatedTime) => {
        switch (status) {
            case "delayed":
                return {
                    color: "danger",
                    variant: "solid",
                    label: "Retrasado",
                    icon: <AlertTriangle size={16} />,
                    cardColor: "bg-danger-50 border-danger-200"
                };
            case "preparing":
                return {
                    color: actualTime > estimatedTime ? "warning" : "primary",
                    variant: "solid",
                    label: "Preparando",
                    icon: <ChefHat size={16} />,
                    cardColor: actualTime > estimatedTime ? "bg-warning-50 border-warning-200" : "bg-primary-50 border-primary-200"
                };
            case "ready":
                return {
                    color: "success",
                    variant: "solid",
                    label: "Listo",
                    icon: <CheckCircle size={16} />,
                    cardColor: "bg-success-50 border-success-200"
                };
            default:
                return {
                    color: "default",
                    variant: "solid",
                    label: "Pendiente",
                    icon: <Clock size={16} />,
                    cardColor: "bg-default-50 border-default-200"
                };
        }
    };

    const handleOrderAction = (order, action) => {
        console.log(`Acción ${action} en orden ${order.id}`);
        // Aquí iría la lógica para manejar las acciones
    };

    const handleViewDetails = (order) => {
        setSelectedOrder(order);
        onOpen();
    };

    const filteredOrders = orders.filter(order => {
        const matchesSearch = order.id.toString().includes(searchTerm) || 
                            order.tableNumber.toString().includes(searchTerm);
        const matchesFilter = filterStatus === "all" || order.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header mejorado con mejor jerarquía visual */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div className="flex items-center gap-3">
                    <h1 className="text-3xl font-bold text-foreground">Órdenes Activas</h1>
                    <Badge content={filteredOrders.length} color="primary" variant="solid">
                        <Bell className="text-primary" size={24} />
                    </Badge>
                </div>
                
                {/* Controles de búsqueda y filtrado para mejor control del usuario */}
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                    <Input
                        placeholder="Buscar por orden o mesa..."
                        value={searchTerm}
                        onValueChange={setSearchTerm}
                        startContent={<Search size={18} />}
                        className="w-full sm:w-64"
                        size="sm"
                    />
                    
                    <Dropdown>
                        <DropdownTrigger>
                            <Button 
                                variant="bordered" 
                                startContent={<Filter size={18} />}
                                size="sm"
                            >
                                Filtrar
                            </Button>
                        </DropdownTrigger>
                        <DropdownMenu 
                            selectedKeys={[filterStatus]} 
                            onAction={(key) => setFilterStatus(key)}
                            selectionMode="single"
                        >
                            <DropdownItem key="all">Todas</DropdownItem>
                            <DropdownItem key="delayed">Retrasadas</DropdownItem>
                            <DropdownItem key="preparing">Preparando</DropdownItem>
                            <DropdownItem key="ready">Listas</DropdownItem>
                        </DropdownMenu>
                    </Dropdown>
                </div>
            </div>

            {/* Grid responsivo para mejor adaptabilidad */}
            {filteredOrders.length === 0 ? (
                <Card className="p-8">
                    <CardBody className="text-center">
                        <p className="text-lg text-default-500">
                            {searchTerm || filterStatus !== "all" 
                                ? "No se encontraron órdenes que coincidan con los filtros." 
                                : "No hay órdenes activas en este momento."}
                        </p>
                    </CardBody>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredOrders.map((order) => {
                        const statusConfig = getStatusConfig(order.status, order.actualTime, order.estimatedTime);
                        const isOverdue = order.actualTime > order.estimatedTime;
                        
                        return (
                            <Card 
                                key={order.id} 
                                className={`${statusConfig.cardColor} border-2 transition-all duration-200 hover:scale-105 hover:shadow-lg`}
                            >
                                <CardHeader className="pb-3">
                                    <div className="flex justify-between items-start w-full">
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-2">
                                                <h3 className="text-xl font-bold">ORDEN {order.id}</h3>
                                                {order.priority === "high" && (
                                                    <Tooltip content="Orden prioritaria">
                                                        <AlertTriangle className="text-danger" size={18} />
                                                    </Tooltip>
                                                )}
                                            </div>
                                            
                                            <Chip
                                                color={statusConfig.color}
                                                variant={statusConfig.variant}
                                                startContent={statusConfig.icon}
                                                size="sm"
                                            >
                                                {statusConfig.label}
                                            </Chip>
                                        </div>

                                        <Dropdown>
                                            <DropdownTrigger>
                                                <Button
                                                    isIconOnly
                                                    variant="light"
                                                    size="sm"
                                                    aria-label="Más opciones"
                                                >
                                                    <MoreVertical size={18} />
                                                </Button>
                                            </DropdownTrigger>
                                            <DropdownMenu onAction={(key) => handleOrderAction(order, key)}>
                                                <DropdownItem key="view" startContent={<Eye size={16} />}>
                                                    Ver detalles
                                                </DropdownItem>
                                                <DropdownItem key="priority" startContent={<AlertTriangle size={16} />}>
                                                    Marcar prioritaria
                                                </DropdownItem>
                                                <DropdownItem key="delay" className="text-warning">
                                                    Reportar retraso
                                                </DropdownItem>
                                            </DropdownMenu>
                                        </Dropdown>
                                    </div>
                                </CardHeader>

                                <CardBody className="pt-0">
                                    {/* Información de tiempo y mesa más clara */}
                                    <div className="flex justify-between items-center mb-4 p-3 bg-content2 rounded-lg">
                                        <div className="text-center">
                                            <p className="text-small font-medium text-default-600">Hora Registrada</p>
                                            <p className="text-lg font-bold">{order.registeredTime}</p>
                                        </div>
                                        
                                        <Divider orientation="vertical" className="h-12" />
                                        
                                        <div className="text-center">
                                            <p className="text-small font-medium text-default-600">Mesa</p>
                                            <div className="flex items-center gap-1 justify-center">
                                                <Users size={18} />
                                                <span className="text-lg font-bold">{order.tableNumber}</span>
                                            </div>
                                        </div>
                                        
                                        <Divider orientation="vertical" className="h-12" />
                                        
                                        <div className="text-center">
                                            <p className="text-small font-medium text-default-600">Mesero No.</p>
                                            <p className="text-lg font-bold">{order.waitNumber}</p>
                                        </div>
                                    </div>

                                    {/* Lista de items mejorada */}
                                    <div className="space-y-2 mb-4">
                                        {order.items.slice(0, 2).map((item, index) => (
                                            <div key={index} className="flex justify-between items-start text-sm">
                                                <div className="flex-1">
                                                    <span className="font-medium">{item.quantity}. {item.name}</span>
                                                    {item.notes && (
                                                        <p className="text-xs text-warning mt-1">{item.notes}</p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                        
                                        {order.items.length > 2 && (
                                            <Button
                                                variant="light"
                                                size="sm"
                                                onPress={() => handleViewDetails(order)}
                                                className="w-full"
                                            >
                                                Ver {order.items.length - 2} items más
                                            </Button>
                                        )}
                                    </div>

                                    {/* Indicador de tiempo con progress bar */}
                                    <div className="mb-4">
                                        <div className="flex justify-between items-center mb-2">
                                            <span className="text-small font-medium">Tiempo transcurrido</span>
                                            <span className={`text-small font-bold ${isOverdue ? 'text-danger' : 'text-primary'}`}>
                                                {order.actualTime}/{order.estimatedTime} min
                                            </span>
                                        </div>
                                        <Progress
                                            value={(order.actualTime / order.estimatedTime) * 100}
                                            color={isOverdue ? "danger" : "primary"}
                                            size="sm"
                                            className="max-w-full"
                                        />
                                    </div>

                                    {/* Botón de acción principal */}
                                    <Button
                                        color={order.status === "ready" ? "success" : statusConfig.color}
                                        variant="solid"
                                        fullWidth
                                        size="lg"
                                        startContent={order.status === "ready" ? <CheckCircle size={18} /> : <Timer size={18} />}
                                        onPress={() => handleOrderAction(order, order.status === "ready" ? "complete" : "update")}
                                    >
                                        {order.status === "ready" ? "Entregar" : "Actualizar Estado"}
                                    </Button>
                                </CardBody>
                            </Card>
                        );
                    })}
                </div>
            )}

            {/* Modal para detalles de orden */}
            <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>
                                Detalles de Orden #{selectedOrder?.id}
                            </ModalHeader>
                            <ModalBody>
                                {selectedOrder && (
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4 p-4 bg-content2 rounded-lg">
                                            <div>
                                                <p className="font-medium">Mesa: {selectedOrder.tableNumber}</p>
                                                <p className="font-medium">Mesero: {selectedOrder.waitNumber}</p>
                                            </div>
                                            <div>
                                                <p className="font-medium">Registrada: {selectedOrder.registeredTime}</p>
                                                <p className="font-medium">Estado: {getStatusConfig(selectedOrder.status).label}</p>
                                            </div>
                                        </div>
                                        
                                        <div>
                                            <h4 className="font-bold mb-3">Items de la orden:</h4>
                                            <div className="space-y-3">
                                                {selectedOrder.items.map((item, index) => (
                                                    <div key={index} className="flex justify-between items-start p-3 bg-content2 rounded-lg">
                                                        <div>
                                                            <p className="font-medium">{item.quantity}x {item.name}</p>
                                                            {item.notes && (
                                                                <p className="text-small text-warning mt-1">Nota: {item.notes}</p>
                                                            )}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cerrar
                                </Button>
                                <Button color="primary" onPress={onClose}>
                                    Actualizar Orden
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}