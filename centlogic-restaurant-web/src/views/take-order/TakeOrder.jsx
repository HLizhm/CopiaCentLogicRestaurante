import { 
    Card, 
    CardBody, 
    CardHeader, 
    Button, 
    Chip, 
    Badge,
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    useDisclosure,
    Tooltip,
    Input,
    Select,
    SelectItem,
    Divider,
    Avatar
} from "@heroui/react";
import { useState } from "react";
import { 
    Users,
    CheckCircle,
    XCircle,
    Clock,
    Search,
    Filter,
    MapPin,
    User,
    ShoppingCart,
    AlertCircle,
    Coffee,
    Utensils,
    Timer,
    ArrowRight,
    Eye,
    Plus,
    Minus,
    DollarSign
} from "lucide-react";

export default function TakeOrder(){
    const { isOpen, onOpen, onOpenChange } = useDisclosure();
    const { isOpen: isOrderOpen, onOpen: onOrderOpen, onOpenChange: onOrderOpenChange } = useDisclosure();
    const [selectedTable, setSelectedTable] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [filterSection, setFilterSection] = useState("all");
    const [customers, setCustomers] = useState(1);

    // Mock data mejorada
    const tables = [
        {
            id: 1,
            number: 1,
            status: "available",
            capacity: 4,
            section: "A",
            position: { row: 1, col: 1 },
            waiter: null,
            lastCleaned: "2:30PM",
            estimatedAvailable: null,
            priority: "normal"
        },
        {
            id: 2,
            number: 2,
            status: "available",
            capacity: 4,
            section: "A",
            position: { row: 1, col: 2 },
            waiter: null,
            lastCleaned: "2:15PM",
            estimatedAvailable: null,
            priority: "normal"
        },
        {
            id: 3,
            number: 3,
            status: "available",
            capacity: 6,
            section: "A",
            position: { row: 1, col: 3 },
            waiter: null,
            lastCleaned: "1:45PM",
            estimatedAvailable: null,
            priority: "normal"
        },
        {
            id: 4,
            number: 4,
            status: "occupied",
            capacity: 4,
            section: "A",
            position: { row: 1, col: 4 },
            waiter: { id: 12, name: "Carlos Mendez" },
            occupiedSince: "1:30PM",
            estimatedAvailable: "3:30PM",
            currentOrder: { total: 450, items: 5 },
            priority: "normal"
        },
        {
            id: 5,
            number: 5,
            status: "unavailable",
            capacity: 4,
            section: "B",
            position: { row: 2, col: 1 },
            waiter: null,
            unavailableReason: "Mantenimiento",
            estimatedAvailable: "4:00PM",
            priority: "normal"
        },
        {
            id: 6,
            number: 6,
            status: "cleaning",
            capacity: 2,
            section: "B",
            position: { row: 2, col: 2 },
            waiter: null,
            estimatedAvailable: "2:45PM",
            priority: "normal"
        },
        {
            id: 7,
            number: 7,
            status: "reserved",
            capacity: 8,
            section: "C",
            position: { row: 2, col: 3 },
            waiter: null,
            reservedFor: "3:00PM",
            customerName: "García",
            priority: "high"
        },
        {
            id: 8,
            number: 8,
            status: "available",
            capacity: 2,
            section: "C",
            position: { row: 2, col: 4 },
            waiter: null,
            lastCleaned: "2:20PM",
            priority: "normal"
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
                    cardColor: "bg-success-50 border-success-200 hover:bg-success-100",
                    textColor: "text-success-800",
                    clickable: true,
                    description: "Mesa lista para nuevos clientes"
                };
            case "occupied":
                return {
                    color: "primary",
                    variant: "solid",
                    label: "Ocupada",
                    icon: <Users size={16} />,
                    cardColor: "bg-primary-50 border-primary-200",
                    textColor: "text-primary-800",
                    clickable: false,
                    description: "Mesa actualmente en uso"
                };
            case "unavailable":
                return {
                    color: "danger",
                    variant: "solid",
                    label: "No Disponible",
                    icon: <XCircle size={16} />,
                    cardColor: "bg-danger-50 border-danger-200",
                    textColor: "text-danger-800",
                    clickable: false,
                    description: "Mesa temporalmente fuera de servicio"
                };
            case "cleaning":
                return {
                    color: "warning",
                    variant: "solid",
                    label: "Limpieza",
                    icon: <Timer size={16} />,
                    cardColor: "bg-warning-50 border-warning-200",
                    textColor: "text-warning-800",
                    clickable: false,
                    description: "Mesa en proceso de limpieza"
                };
            case "reserved":
                return {
                    color: "secondary",
                    variant: "solid",
                    label: "Reservada",
                    icon: <Clock size={16} />,
                    cardColor: "bg-secondary-50 border-secondary-200",
                    textColor: "text-secondary-800",
                    clickable: false,
                    description: "Mesa con reservación confirmada"
                };
            default:
                return {
                    color: "default",
                    variant: "solid",
                    label: "Sin estado",
                    icon: <AlertCircle size={16} />,
                    cardColor: "bg-default-50 border-default-200",
                    textColor: "text-default-800",
                    clickable: false,
                    description: "Estado desconocido"
                };
        }
    };

    const handleTableClick = (table) => {
        const statusConfig = getStatusConfig(table.status);
        if (statusConfig.clickable) {
            setSelectedTable(table);
            onOpen();
        }
    };

    const handleStartOrder = () => {
        console.log(`Iniciando orden en mesa ${selectedTable?.number} para ${customers} personas`);
        onOrderOpen();
    };

    const getStatusCount = (status) => {
        return tables.filter(table => table.status === status).length;
    };

    const filteredTables = tables.filter(table => {
        const matchesSearch = table.number.toString().includes(searchTerm) ||
                            table.section.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = filterStatus === "all" || table.status === filterStatus;
        const matchesSection = filterSection === "all" || table.section === filterSection;
        return matchesSearch && matchesStatus && matchesSection;
    });

    const sections = [...new Set(tables.map(table => table.section))].sort();

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header con estadísticas */}
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
                <div className="flex flex-col gap-3">
                    <h1 className="text-3xl font-bold text-foreground">Tomar Nueva Orden</h1>
                    <p className="text-default-600">Selecciona una mesa disponible para comenzar</p>
                    
                    {/* Resumen de estados */}
                    <div className="flex flex-wrap gap-2">
                        <Chip color="success" variant="flat" size="sm">
                            {getStatusCount("available")} Disponibles
                        </Chip>
                        <Chip color="primary" variant="flat" size="sm">
                            {getStatusCount("occupied")} Ocupadas
                        </Chip>
                        <Chip color="secondary" variant="flat" size="sm">
                            {getStatusCount("reserved")} Reservadas
                        </Chip>
                        <Chip color="warning" variant="flat" size="sm">
                            {getStatusCount("cleaning")} En limpieza
                        </Chip>
                        <Chip color="danger" variant="flat" size="sm">
                            {getStatusCount("unavailable")} No disponibles
                        </Chip>
                    </div>
                </div>
                
                {/* Controles de filtrado */}
                <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                    <Input
                        placeholder="Buscar mesa o sección..."
                        value={searchTerm}
                        onValueChange={setSearchTerm}
                        startContent={<Search size={18} />}
                        className="w-full sm:w-48"
                        size="sm"
                    />
                    
                    <Select 
                        placeholder="Estado"
                        selectedKeys={[filterStatus]}
                        onSelectionChange={(keys) => setFilterStatus(Array.from(keys)[0] || "all")}
                        className="w-full sm:w-40"
                        size="sm"
                        startContent={<Filter size={18} />}
                    >
                        <SelectItem key="all">Todos</SelectItem>
                        <SelectItem key="available">Disponibles</SelectItem>
                        <SelectItem key="occupied">Ocupadas</SelectItem>
                        <SelectItem key="reserved">Reservadas</SelectItem>
                        <SelectItem key="cleaning">Limpieza</SelectItem>
                        <SelectItem key="unavailable">No disponibles</SelectItem>
                    </Select>
                    
                    <Select 
                        placeholder="Sección"
                        selectedKeys={[filterSection]}
                        onSelectionChange={(keys) => setFilterSection(Array.from(keys)[0] || "all")}
                        className="w-full sm:w-32"
                        size="sm"
                        startContent={<MapPin size={18} />}
                    >
                        <SelectItem key="all">Todas</SelectItem>
                        {sections.map(section => (
                            <SelectItem key={section}>Sección {section}</SelectItem>
                        ))}
                    </Select>
                </div>
            </div>

            {/* Leyenda de estados */}
            <Card className="mb-6">
                <CardBody className="p-4">
                    <div className="flex flex-wrap gap-4 justify-center items-center">
                        <div className="flex items-center gap-2">
                            <CheckCircle size={16} className="text-success" />
                            <span className="text-sm">Disponible - Clic para ordenar</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Users size={16} className="text-primary" />
                            <span className="text-sm">Ocupada - Ver detalles</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock size={16} className="text-secondary" />
                            <span className="text-sm">Reservada - Información</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Timer size={16} className="text-warning" />
                            <span className="text-sm">En limpieza - Tiempo estimado</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <XCircle size={16} className="text-danger" />
                            <span className="text-sm">No disponible - Motivo</span>
                        </div>
                    </div>
                </CardBody>
            </Card>

            {/* Grid de mesas */}
            {filteredTables.length === 0 ? (
                <Card className="p-8">
                    <CardBody className="text-center">
                        <AlertCircle size={48} className="text-default-400 mx-auto mb-4" />
                        <p className="text-lg text-default-500">
                            {searchTerm || filterStatus !== "all" || filterSection !== "all"
                                ? "No se encontraron mesas que coincidan con los filtros." 
                                : "No hay mesas disponibles en este momento."}
                        </p>
                        <Button 
                            color="primary" 
                            variant="light" 
                            className="mt-4"
                            onPress={() => {
                                setSearchTerm("");
                                setFilterStatus("all");
                                setFilterSection("all");
                            }}
                        >
                            Limpiar filtros
                        </Button>
                    </CardBody>
                </Card>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredTables.map((table) => {
                        const statusConfig = getStatusConfig(table.status);
                        
                        return (
                            <Card 
                                key={table.id} 
                                className={`${statusConfig.cardColor} border-2 transition-all duration-200 ${
                                    statusConfig.clickable 
                                        ? 'hover:scale-105 hover:shadow-lg cursor-pointer' 
                                        : 'opacity-75'
                                }`}
                                isPressable={statusConfig.clickable}
                                onPress={() => handleTableClick(table)}
                            >
                                <CardHeader className="pb-3">
                                    <div className="flex justify-between items-start w-full">
                                        <div className="flex flex-col gap-2">
                                            <div className="flex items-center gap-2">
                                                <h3 className={`text-2xl font-bold ${statusConfig.textColor}`}>
                                                    MESA {table.number}
                                                </h3>
                                                
                                                {table.priority === "high" && (
                                                    <Tooltip content="Mesa prioritaria">
                                                        <Badge content="!" color="danger" size="sm">
                                                            <div></div>
                                                        </Badge>
                                                    </Tooltip>
                                                )}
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

                                        <Badge 
                                            content={table.capacity} 
                                            color="default" 
                                            size="sm"
                                            className="min-w-6"
                                        >
                                            <Users size={24} className="text-default-500" />
                                        </Badge>
                                    </div>
                                </CardHeader>

                                <CardBody className="pt-0">
                                    {/* Información específica por estado */}
                                    <div className="space-y-3">
                                        {table.status === "available" && (
                                            <div className="text-center">
                                                <div className="p-4 bg-success-100 rounded-lg mb-3">
                                                    <CheckCircle size={32} className="text-success mx-auto mb-2" />
                                                    <p className="text-sm font-medium text-success-800">
                                                        Lista para nuevos clientes
                                                    </p>
                                                </div>
                                                
                                                <p className="text-xs text-default-600 mb-3">
                                                    Última limpieza: {table.lastCleaned}
                                                </p>
                                                
                                                <Button
                                                    color="success"
                                                    variant="solid"
                                                    fullWidth
                                                    size="lg"
                                                    startContent={<Plus size={18} />}
                                                    onPress={() => handleTableClick(table)}
                                                >
                                                    Tomar Orden
                                                </Button>
                                            </div>
                                        )}

                                        {table.status === "occupied" && (
                                            <div>
                                                <div className="p-3 bg-primary-100 rounded-lg space-y-2">
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-xs text-primary-700">Mesero:</span>
                                                        <span className="text-sm font-medium">{table.waiter?.name}</span>
                                                    </div>
                                                    
                                                    <div className="flex justify-between items-center">
                                                        <span className="text-xs text-primary-700">Desde:</span>
                                                        <span className="text-sm font-medium">{table.occupiedSince}</span>
                                                    </div>
                                                    
                                                    {table.currentOrder && (
                                                        <>
                                                            <div className="flex justify-between items-center">
                                                                <span className="text-xs text-primary-700">Total actual:</span>
                                                                <span className="text-sm font-medium">${table.currentOrder.total}</span>
                                                            </div>
                                                            
                                                            <div className="flex justify-between items-center">
                                                                <span className="text-xs text-primary-700">Items:</span>
                                                                <span className="text-sm font-medium">{table.currentOrder.items}</span>
                                                            </div>
                                                        </>
                                                    )}
                                                </div>
                                                
                                                <Button
                                                    color="primary"
                                                    variant="bordered"
                                                    fullWidth
                                                    size="sm"
                                                    startContent={<Eye size={16} />}
                                                    className="mt-3"
                                                >
                                                    Ver Detalles
                                                </Button>
                                            </div>
                                        )}

                                        {table.status === "reserved" && (
                                            <div className="text-center">
                                                <div className="p-3 bg-secondary-100 rounded-lg">
                                                    <Clock size={24} className="text-secondary mx-auto mb-2" />
                                                    <p className="text-sm font-medium text-secondary-800 mb-1">
                                                        Reservada para: {table.reservedFor}
                                                    </p>
                                                    {table.customerName && (
                                                        <p className="text-xs text-secondary-700">
                                                            Cliente: {table.customerName}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {table.status === "cleaning" && (
                                            <div className="text-center">
                                                <div className="p-3 bg-warning-100 rounded-lg">
                                                    <Timer size={24} className="text-warning mx-auto mb-2" />
                                                    <p className="text-sm font-medium text-warning-800">
                                                        En proceso de limpieza
                                                    </p>
                                                    {table.estimatedAvailable && (
                                                        <p className="text-xs text-warning-700 mt-1">
                                                            Disponible aprox: {table.estimatedAvailable}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        )}

                                        {table.status === "unavailable" && (
                                            <div className="text-center">
                                                <div className="p-3 bg-danger-100 rounded-lg">
                                                    <XCircle size={24} className="text-danger mx-auto mb-2" />
                                                    <p className="text-sm font-medium text-danger-800 mb-1">
                                                        No disponible
                                                    </p>
                                                    {table.unavailableReason && (
                                                        <p className="text-xs text-danger-700 mb-2">
                                                            Motivo: {table.unavailableReason}
                                                        </p>
                                                    )}
                                                    {table.estimatedAvailable && (
                                                        <p className="text-xs text-danger-700">
                                                            Disponible aprox: {table.estimatedAvailable}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </CardBody>
                            </Card>
                        );
                    })}
                </div>
            )}

            {/* Modal de confirmación para mesa seleccionada */}
            <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>
                                <div className="flex items-center gap-2">
                                    <ShoppingCart size={20} />
                                    Configurar Nueva Orden - Mesa {selectedTable?.number}
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    {selectedTable && (
                                        <Card className="bg-success-50 border border-success-200">
                                            <CardBody className="p-4">
                                                <div className="grid grid-cols-2 gap-4 text-sm">
                                                    <div>
                                                        <p className="font-medium">Mesa: {selectedTable.number}</p>
                                                        <p className="text-default-600">Sección: {selectedTable.section}</p>
                                                    </div>
                                                    <div>
                                                        <p className="font-medium">Capacidad: {selectedTable.capacity} personas</p>
                                                        <p className="text-default-600">Última limpieza: {selectedTable.lastCleaned}</p>
                                                    </div>
                                                </div>
                                            </CardBody>
                                        </Card>
                                    )}
                                    
                                    <div>
                                        <label className="block text-sm font-medium mb-2">
                                            Número de comensales
                                        </label>
                                        <div className="flex items-center gap-3">
                                            <Button
                                                isIconOnly
                                                variant="bordered"
                                                size="sm"
                                                onPress={() => setCustomers(Math.max(1, customers - 1))}
                                                isDisabled={customers <= 1}
                                            >
                                                <Minus size={16} />
                                            </Button>
                                            
                                            <div className="flex items-center gap-2 px-4">
                                                <Users size={16} />
                                                <span className="text-xl font-bold min-w-8 text-center">
                                                    {customers}
                                                </span>
                                            </div>
                                            
                                            <Button
                                                isIconOnly
                                                variant="bordered"
                                                size="sm"
                                                onPress={() => setCustomers(Math.min(selectedTable?.capacity || 8, customers + 1))}
                                                isDisabled={customers >= (selectedTable?.capacity || 8)}
                                            >
                                                <Plus size={16} />
                                            </Button>
                                        </div>
                                        
                                        {selectedTable && customers > selectedTable.capacity && (
                                            <p className="text-warning text-xs mt-2">
                                                ⚠️ Excede la capacidad recomendada de la mesa
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button 
                                    color="success" 
                                    onPress={handleStartOrder}
                                    startContent={<ArrowRight size={16} />}
                                >
                                    Iniciar Orden
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal de orden iniciada */}
            <Modal isOpen={isOrderOpen} onOpenChange={onOrderOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>
                                <div className="flex items-center gap-2">
                                    <CheckCircle size={20} className="text-success" />
                                    Orden Iniciada - Mesa {selectedTable?.number}
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                <div className="text-center space-y-4">
                                    <div className="p-6 bg-success-50 rounded-lg">
                                        <CheckCircle size={48} className="text-success mx-auto mb-4" />
                                        <h3 className="text-xl font-bold text-success-800 mb-2">
                                            ¡Orden iniciada exitosamente!
                                        </h3>
                                        <p className="text-success-700">
                                            Mesa {selectedTable?.number} ahora está ocupada por {customers} comensales
                                        </p>
                                    </div>
                                    
                                    <div className="flex gap-4 justify-center">
                                        <div className="text-center">
                                            <div className="bg-primary-100 p-3 rounded-lg mb-2">
                                                <Utensils size={24} className="text-primary mx-auto" />
                                            </div>
                                            <p className="text-sm font-medium">Agregar productos</p>
                                        </div>
                                        
                                        <div className="text-center">
                                            <div className="bg-warning-100 p-3 rounded-lg mb-2">
                                                <Coffee size={24} className="text-warning mx-auto" />
                                            </div>
                                            <p className="text-sm font-medium">Bebidas rápidas</p>
                                        </div>
                                        
                                        <div className="text-center">
                                            <div className="bg-secondary-100 p-3 rounded-lg mb-2">
                                                <DollarSign size={24} className="text-secondary mx-auto" />
                                            </div>
                                            <p className="text-sm font-medium">Ver cuenta</p>
                                        </div>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button 
                                    color="primary" 
                                    onPress={onClose}
                                    startContent={<Plus size={16} />}
                                    size="lg"
                                    fullWidth
                                >
                                    Comenzar a Agregar Productos
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}