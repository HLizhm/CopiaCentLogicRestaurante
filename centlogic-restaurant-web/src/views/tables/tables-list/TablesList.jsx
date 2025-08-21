import { 
    Card, 
    CardBody, 
    CardHeader, 
    Button, 
    Chip, 
    Badge,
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
    Divider,
    Input,
    Select,
    SelectItem
} from "@heroui/react";
import { useState } from "react";
import { 
    Users, 
    Clock, 
    DollarSign,
    AlertCircle,
    CheckCircle,
    XCircle,
    Plus,
    MoreVertical,
    Search,
    Filter,
    Eye,
    Edit,
    Trash2,
    UserPlus,
    Lock,
    Unlock,
    Timer,
    Receipt,
    MapPin
} from "lucide-react";

export default function TablesList() {
    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const { isOpen: isAssignOpen, onOpen: onAssignOpen, onOpenChange: onAssignOpenChange } = useDisclosure();
    const [selectedTable, setSelectedTable] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");

    // Mock data mejorada para mejor usabilidad
    const tables = [
        {
            id: 1,
            number: 1,
            waiterId: 12,
            waiterName: "Carlos Mendez",
            status: "available", // available, occupied, blocked, cleaning
            totalAmount: 0,
            timeOccupied: null,
            capacity: 4,
            section: "A",
            lastCleaned: "2:30PM",
            orders: []
        },
        {
            id: 2,
            number: 2,
            waiterId: 12,
            waiterName: "Carlos Mendez",
            status: "occupied",
            totalAmount: 450,
            timeOccupied: "1:15:01",
            capacity: 4,
            section: "A",
            lastCleaned: "1:00PM",
            orders: [
                { id: 101, items: 3, status: "preparing" },
                { id: 102, items: 2, status: "ready" }
            ]
        },
        {
            id: 3,
            number: 3,
            waiterId: 12,
            waiterName: "Carlos Mendez",
            status: "blocked",
            totalAmount: 0,
            timeOccupied: null,
            capacity: 6,
            section: "B",
            lastCleaned: "12:45PM",
            orders: [],
            blockReason: "Mantenimiento programado"
        },
        {
            id: 4,
            number: 4,
            waiterId: 12,
            waiterName: "Carlos Mendez",
            status: "cleaning",
            totalAmount: 0,
            timeOccupied: null,
            capacity: 4,
            section: "A",
            lastCleaned: null,
            orders: []
        },
        {
            id: 5,
            number: 5,
            waiterId: 12,
            waiterName: "Carlos Mendez",
            status: "available",
            totalAmount: 0,
            timeOccupied: null,
            capacity: 2,
            section: "B",
            lastCleaned: "2:15PM",
            orders: []
        },
        {
            id: 6,
            number: 6,
            waiterId: 12,
            waiterName: "Carlos Mendez",
            status: "occupied",
            totalAmount: 280,
            timeOccupied: "0:45:30",
            capacity: 4,
            section: "A",
            lastCleaned: "1:30PM",
            orders: [
                { id: 103, items: 4, status: "served" }
            ]
        }
    ];

    const getStatusConfig = (status) => {
        switch (status) {
            case "available":
                return {
                    color: "success",
                    variant: "solid",
                    label: "Disponible",
                    icon: <CheckCircle size={16} />,
                    cardColor: "bg-success-50 border-success-200",
                    actionColor: "success"
                };
            case "occupied":
                return {
                    color: "primary",
                    variant: "solid",
                    label: "Ocupada",
                    icon: <Users size={16} />,
                    cardColor: "bg-primary-50 border-primary-200",
                    actionColor: "primary"
                };
            case "blocked":
                return {
                    color: "danger",
                    variant: "solid",
                    label: "Bloqueada",
                    icon: <Lock size={16} />,
                    cardColor: "bg-danger-50 border-danger-200",
                    actionColor: "danger"
                };
            case "cleaning":
                return {
                    color: "warning",
                    variant: "solid",
                    label: "Limpieza",
                    icon: <Timer size={16} />,
                    cardColor: "bg-warning-50 border-warning-200",
                    actionColor: "warning"
                };
            default:
                return {
                    color: "default",
                    variant: "solid",
                    label: "Sin estado",
                    icon: <AlertCircle size={16} />,
                    cardColor: "bg-default-50 border-default-200",
                    actionColor: "default"
                };
        }
    };

    const handleTableAction = (table, action) => {
        console.log(`Acción ${action} en mesa ${table.number}`);
        // Aquí iría la lógica para manejar las acciones
    };

    const handleViewDetails = (table) => {
        setSelectedTable(table);
        onOpen();
    };

    const handleAssignWaiter = (table) => {
        setSelectedTable(table);
        onAssignOpen();
    };

    const getStatusCount = (status) => {
        return tables.filter(table => table.status === status).length;
    };

    const filteredTables = tables.filter(table => {
        const matchesSearch = table.number.toString().includes(searchTerm) || 
                            table.waiterName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            table.section.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFilter = filterStatus === "all" || table.status === filterStatus;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header mejorado con estadísticas */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
                <div className="flex flex-col gap-3">
                    <h1 className="text-3xl font-bold text-foreground">Gestión de Mesas</h1>
                    
                    {/* Resumen de estados */}
                    <div className="flex flex-wrap gap-2">
                        <Chip color="success" variant="flat" size="sm">
                            {getStatusCount("available")} Disponibles
                        </Chip>
                        <Chip color="primary" variant="flat" size="sm">
                            {getStatusCount("occupied")} Ocupadas
                        </Chip>
                        <Chip color="danger" variant="flat" size="sm">
                            {getStatusCount("blocked")} Bloqueadas
                        </Chip>
                        <Chip color="warning" variant="flat" size="sm">
                            {getStatusCount("cleaning")} En limpieza
                        </Chip>
                    </div>
                </div>
                
                {/* Controles */}
                <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                    <Input
                        placeholder="Buscar mesa, mesero o sección..."
                        value={searchTerm}
                        onValueChange={setSearchTerm}
                        startContent={<Search size={18} />}
                        className="w-full sm:w-64"
                        size="sm"
                    />
                    
                    <Select 
                        placeholder="Filtrar por estado"
                        selectedKeys={[filterStatus]}
                        onSelectionChange={(keys) => setFilterStatus(Array.from(keys)[0] || "all")}
                        className="w-full sm:w-48"
                        size="sm"
                        startContent={<Filter size={18} />}
                    >
                        <SelectItem key="all">Todas las mesas</SelectItem>
                        <SelectItem key="available">Disponibles</SelectItem>
                        <SelectItem key="occupied">Ocupadas</SelectItem>
                        <SelectItem key="blocked">Bloqueadas</SelectItem>
                        <SelectItem key="cleaning">En limpieza</SelectItem>
                    </Select>
                </div>
            </div>

            {/* Grid de mesas */}
            {filteredTables.length === 0 ? (
                <Card className="p-8">
                    <CardBody className="text-center">
                        <p className="text-lg text-default-500">
                            {searchTerm || filterStatus !== "all" 
                                ? "No se encontraron mesas que coincidan con los filtros." 
                                : "No hay mesas registradas."}
                        </p>
                    </CardBody>
                </Card>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredTables.map((table) => {
                        const statusConfig = getStatusConfig(table.status);
                        
                        return (
                            <Card 
                                key={table.id} 
                                className={`${statusConfig.cardColor} border-2 transition-all duration-200 hover:scale-105 hover:shadow-lg`}
                            >
                                <CardHeader className="pb-3">
                                    <div className="flex justify-between items-start w-full">
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-2">
                                                <h3 className="text-2xl font-bold">MESA {table.number}</h3>
                                                <Badge 
                                                    content={table.capacity} 
                                                    color="default" 
                                                    size="sm"
                                                    className="min-w-6"
                                                >
                                                    <Users size={20} className="text-default-500" />
                                                </Badge>
                                            </div>
                                            
                                            <div className="flex items-center gap-2">
                                                <Chip
                                                    color={statusConfig.color}
                                                    variant={statusConfig.variant}
                                                    startContent={statusConfig.icon}
                                                    size="sm"
                                                >
                                                    {statusConfig.label}
                                                </Chip>
                                                
                                                <Chip variant="flat" size="sm" startContent={<MapPin size={12} />}>
                                                    Sección {table.section}
                                                </Chip>
                                            </div>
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
                                            <DropdownMenu onAction={(key) => {
                                                if (key === "view") handleViewDetails(table);
                                                else if (key === "assign") handleAssignWaiter(table);
                                                else handleTableAction(table, key);
                                            }}>
                                                <DropdownItem key="view" startContent={<Eye size={16} />}>
                                                    Ver detalles
                                                </DropdownItem>
                                                <DropdownItem key="assign" startContent={<UserPlus size={16} />}>
                                                    Asignar mesero
                                                </DropdownItem>
                                                {table.status === "blocked" ? (
                                                    <DropdownItem key="unblock" startContent={<Unlock size={16} />}>
                                                        Desbloquear
                                                    </DropdownItem>
                                                ) : (
                                                    <DropdownItem key="block" startContent={<Lock size={16} />} className="text-danger">
                                                        Bloquear
                                                    </DropdownItem>
                                                )}
                                            </DropdownMenu>
                                        </Dropdown>
                                    </div>
                                </CardHeader>

                                <CardBody className="pt-0">
                                    {/* Información del mesero */}
                                    <div className="mb-4 p-3 bg-content2 rounded-lg">
                                        <p className="text-small font-medium text-default-600 mb-1">Mesero Asignado</p>
                                        <p className="font-semibold">No. {table.waiterId}</p>
                                        <p className="text-sm text-default-600">{table.waiterName}</p>
                                    </div>

                                    {/* Información específica por estado */}
                                    {table.status === "occupied" && (
                                        <div className="space-y-3 mb-4">
                                            <div className="flex justify-between items-center p-2 bg-primary-50 rounded-lg">
                                                <div className="flex items-center gap-2">
                                                    <DollarSign size={16} className="text-primary" />
                                                    <span className="text-small font-medium">Total:</span>
                                                </div>
                                                <span className="font-bold text-primary">${table.totalAmount}</span>
                                            </div>
                                            
                                            <div className="flex justify-between items-center p-2 bg-primary-50 rounded-lg">
                                                <div className="flex items-center gap-2">
                                                    <Clock size={16} className="text-primary" />
                                                    <span className="text-small font-medium">Tiempo:</span>
                                                </div>
                                                <span className="font-bold text-primary">{table.timeOccupied}</span>
                                            </div>

                                            {table.orders.length > 0 && (
                                                <div className="p-2 bg-content2 rounded-lg">
                                                    <p className="text-small font-medium mb-2">Órdenes activas:</p>
                                                    <div className="flex flex-wrap gap-1">
                                                        {table.orders.map((order, index) => (
                                                            <Chip 
                                                                key={index} 
                                                                size="sm" 
                                                                variant="flat"
                                                                color={order.status === "ready" ? "success" : "primary"}
                                                            >
                                                                #{order.id}
                                                            </Chip>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    {table.status === "blocked" && table.blockReason && (
                                        <div className="mb-4 p-3 bg-danger-50 rounded-lg border border-danger-200">
                                            <div className="flex items-start gap-2">
                                                <AlertCircle size={16} className="text-danger mt-0.5" />
                                                <div>
                                                    <p className="text-small font-medium text-danger">Motivo del bloqueo:</p>
                                                    <p className="text-small">{table.blockReason}</p>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {table.lastCleaned && (
                                        <div className="mb-4 text-center">
                                            <p className="text-tiny text-default-500">
                                                Última limpieza: {table.lastCleaned}
                                            </p>
                                        </div>
                                    )}

                                    {/* Botones de acción principales */}
                                    <div className="space-y-2">
                                        {table.status === "available" && (
                                            <Button
                                                color="success"
                                                variant="solid"
                                                fullWidth
                                                startContent={<UserPlus size={18} />}
                                                onPress={() => handleTableAction(table, "assign_customers")}
                                            >
                                                Asignar Clientes
                                            </Button>
                                        )}
                                        
                                        {table.status === "occupied" && (
                                            <div className="flex gap-2">
                                                <Button
                                                    color="primary"
                                                    variant="solid"
                                                    className="flex-1"
                                                    startContent={<Plus size={18} />}
                                                    onPress={() => handleTableAction(table, "add_order")}
                                                >
                                                    Nueva Orden
                                                </Button>
                                                <Button
                                                    color="success"
                                                    variant="solid"
                                                    className="flex-1"
                                                    startContent={<Receipt size={18} />}
                                                    onPress={() => handleTableAction(table, "generate_bill")}
                                                >
                                                    Cuenta
                                                </Button>
                                            </div>
                                        )}
                                        
                                        {table.status === "cleaning" && (
                                            <Button
                                                color="success"
                                                variant="solid"
                                                fullWidth
                                                startContent={<CheckCircle size={18} />}
                                                onPress={() => handleTableAction(table, "finish_cleaning")}
                                            >
                                                Finalizar Limpieza
                                            </Button>
                                        )}
                                        
                                        {table.status === "blocked" && (
                                            <Button
                                                color="primary"
                                                variant="solid"
                                                fullWidth
                                                startContent={<Unlock size={18} />}
                                                onPress={() => handleTableAction(table, "unblock")}
                                            >
                                                Desbloquear Mesa
                                            </Button>
                                        )}
                                    </div>
                                </CardBody>
                            </Card>
                        );
                    })}
                </div>
            )}

            {/* Botón flotante para agregar nueva mesa */}
            <div className="fixed bottom-6 right-6">
                <Tooltip content="Agregar nueva mesa">
                    <Button
                        color="success"
                        size="lg"
                        isIconOnly
                        className="w-16 h-16 shadow-lg"
                        onPress={() => handleTableAction(null, "add_table")}
                    >
                        <Plus size={24} />
                    </Button>
                </Tooltip>
            </div>

            {/* Modal para detalles de mesa */}
            <Modal isOpen={isOpen} onOpenChange={onOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>
                                Detalles de Mesa #{selectedTable?.number}
                            </ModalHeader>
                            <ModalBody>
                                {selectedTable && (
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4 p-4 bg-content2 rounded-lg">
                                            <div>
                                                <p className="font-medium">Estado: {getStatusConfig(selectedTable.status).label}</p>
                                                <p className="font-medium">Capacidad: {selectedTable.capacity} personas</p>
                                                <p className="font-medium">Sección: {selectedTable.section}</p>
                                            </div>
                                            <div>
                                                <p className="font-medium">Mesero: {selectedTable.waiterName}</p>
                                                <p className="font-medium">No. Mesero: {selectedTable.waiterId}</p>
                                                {selectedTable.lastCleaned && (
                                                    <p className="font-medium">Última limpieza: {selectedTable.lastCleaned}</p>
                                                )}
                                            </div>
                                        </div>
                                        
                                        {selectedTable.status === "occupied" && (
                                            <div>
                                                <h4 className="font-bold mb-3">Información de ocupación:</h4>
                                                <div className="space-y-2 p-4 bg-primary-50 rounded-lg">
                                                    <p>Total acumulado: <span className="font-bold">${selectedTable.totalAmount}</span></p>
                                                    <p>Tiempo ocupada: <span className="font-bold">{selectedTable.timeOccupied}</span></p>
                                                    <p>Órdenes activas: <span className="font-bold">{selectedTable.orders.length}</span></p>
                                                </div>
                                            </div>
                                        )}

                                        {selectedTable.status === "blocked" && selectedTable.blockReason && (
                                            <div className="p-4 bg-danger-50 rounded-lg border border-danger-200">
                                                <h4 className="font-bold mb-2 text-danger">Motivo del bloqueo:</h4>
                                                <p>{selectedTable.blockReason}</p>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cerrar
                                </Button>
                                <Button color="primary" onPress={onClose}>
                                    Editar Mesa
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal para asignar mesero */}
            <Modal isOpen={isAssignOpen} onOpenChange={onAssignOpenChange}>
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>
                                Asignar Mesero - Mesa #{selectedTable?.number}
                            </ModalHeader>
                            <ModalBody>
                                <Select 
                                    placeholder="Seleccionar mesero"
                                    label="Mesero disponible"
                                >
                                    <SelectItem key="12">Carlos Mendez - No. 12</SelectItem>
                                    <SelectItem key="15">Ana García - No. 15</SelectItem>
                                    <SelectItem key="18">Pedro López - No. 18</SelectItem>
                                </Select>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="primary" onPress={onClose}>
                                    Asignar
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}