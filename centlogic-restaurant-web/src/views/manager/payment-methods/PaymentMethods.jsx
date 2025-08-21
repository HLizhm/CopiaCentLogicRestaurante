import { 
    Card, 
    CardBody, 
    CardHeader, 
    Button, 
    Chip, 
    Badge,
    Table,
    TableHeader,
    TableColumn,
    TableBody,
    TableRow,
    TableCell,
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
    Checkbox,
    Switch,
    Textarea,
    Divider,
    Avatar,
    ButtonGroup,
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
    DropdownItem
} from "@heroui/react";
import { useState, useMemo } from "react";
import { 
    Search,
    Filter,
    Plus,
    Edit,
    Trash2,
    Eye,
    CreditCard,
    Banknote,
    Smartphone,
    Globe,
    Shield,
    CheckCircle,
    XCircle,
    AlertTriangle,
    MoreVertical,
    RefreshCw,
    Download,
    Settings,
    DollarSign,
    Percent,
    Clock,
    TrendingUp,
    Users
} from "lucide-react";

export default function PaymentMethods(){
    const { isOpen: isAddOpen, onOpen: onAddOpen, onOpenChange: onAddOpenChange } = useDisclosure();
    const { isOpen: isEditOpen, onOpen: onEditOpen, onOpenChange: onEditOpenChange } = useDisclosure();
    const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onOpenChange: onDeleteOpenChange } = useDisclosure();
    const { isOpen: isDetailOpen, onOpen: onDetailOpen, onOpenChange: onDetailOpenChange } = useDisclosure();
    
    const [selectedMethod, setSelectedMethod] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [typeFilter, setTypeFilter] = useState("all");
    const [formData, setFormData] = useState({
        name: "",
        type: "",
        description: "",
        isActive: true,
        acceptsPartialPayments: false,
        commission: 0,
        minAmount: 0,
        maxAmount: null,
        processingTime: "",
        provider: "",
        icon: ""
    });

    // Mock data para métodos de pago - Principio 1: Visibilidad del estado del sistema
    const [paymentMethods, setPaymentMethods] = useState([
        {
            id: "PAY-001",
            name: "Efectivo",
            type: "cash",
            typeDisplay: "Efectivo",
            description: "Pago en efectivo tradicional",
            isActive: true,
            acceptsPartialPayments: true,
            commission: 0,
            minAmount: 0,
            maxAmount: null,
            processingTime: "Inmediato",
            provider: "Interno",
            icon: "💵",
            usage: {
                totalTransactions: 1247,
                totalAmount: 234567.89,
                lastUsed: "17/08/25 4:30 PM",
                popularityScore: 85
            },
            createdAt: "01/01/2024",
            updatedAt: "15/08/25"
        },
        {
            id: "PAY-002",
            name: "Tarjeta de Crédito/Débito",
            type: "card",
            typeDisplay: "Tarjeta",
            description: "Pagos con tarjetas Visa, MasterCard, American Express",
            isActive: true,
            acceptsPartialPayments: true,
            commission: 3.5,
            minAmount: 10,
            maxAmount: 50000,
            processingTime: "1-2 minutos",
            provider: "PayPal/Stripe",
            icon: "💳",
            usage: {
                totalTransactions: 2456,
                totalAmount: 567890.12,
                lastUsed: "17/08/25 5:15 PM",
                popularityScore: 95
            },
            createdAt: "01/01/2024",
            updatedAt: "10/08/25"
        },
        {
            id: "PAY-003",
            name: "Transferencia Bancaria",
            type: "transfer",
            typeDisplay: "Transferencia",
            description: "Transferencias electrónicas y SPEI",
            isActive: true,
            acceptsPartialPayments: false,
            commission: 1.5,
            minAmount: 100,
            maxAmount: 100000,
            processingTime: "Inmediato",
            provider: "Banco Santander",
            icon: "🏦",
            usage: {
                totalTransactions: 456,
                totalAmount: 189034.56,
                lastUsed: "17/08/25 2:45 PM",
                popularityScore: 65
            },
            createdAt: "15/02/2024",
            updatedAt: "12/08/25"
        },
        {
            id: "PAY-004",
            name: "PayPal",
            type: "digital",
            typeDisplay: "Digital",
            description: "Pagos digitales a través de PayPal",
            isActive: true,
            acceptsPartialPayments: true,
            commission: 4.2,
            minAmount: 5,
            maxAmount: 25000,
            processingTime: "Inmediato",
            provider: "PayPal Inc.",
            icon: "🌐",
            usage: {
                totalTransactions: 789,
                totalAmount: 123456.78,
                lastUsed: "17/08/25 1:20 PM",
                popularityScore: 75
            },
            createdAt: "01/03/2024",
            updatedAt: "16/08/25"
        },
        {
            id: "PAY-005",
            name: "Vales de Despensa",
            type: "voucher",
            typeDisplay: "Vale",
            description: "Vales electrónicos de despensa y regalo",
            isActive: false,
            acceptsPartialPayments: false,
            commission: 2.0,
            minAmount: 50,
            maxAmount: 5000,
            processingTime: "2-5 minutos",
            provider: "Edenred México",
            icon: "🎫",
            usage: {
                totalTransactions: 123,
                totalAmount: 45678.90,
                lastUsed: "10/08/25 11:30 AM",
                popularityScore: 35
            },
            createdAt: "20/05/2024",
            updatedAt: "10/08/25"
        }
    ]);

    // Estadísticas generales - Principio 1: Visibilidad del estado del sistema
    const statistics = useMemo(() => {
        const activeMethods = paymentMethods.filter(method => method.isActive);
        const totalTransactions = paymentMethods.reduce((sum, method) => sum + method.usage.totalTransactions, 0);
        const totalAmount = paymentMethods.reduce((sum, method) => sum + method.usage.totalAmount, 0);
        const avgCommission = paymentMethods.reduce((sum, method) => sum + method.commission, 0) / paymentMethods.length;
        
        return {
            totalMethods: paymentMethods.length,
            activeMethods: activeMethods.length,
            totalTransactions,
            totalAmount,
            avgCommission
        };
    }, [paymentMethods]);

    // Filtros aplicados - Principio 3: Control del usuario y libertad
    const filteredMethods = useMemo(() => {
        return paymentMethods.filter(method => {
            const matchesSearch = searchTerm === "" || 
                method.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                method.provider.toLowerCase().includes(searchTerm.toLowerCase()) ||
                method.description.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesStatus = statusFilter === "all" || 
                (statusFilter === "active" && method.isActive) ||
                (statusFilter === "inactive" && !method.isActive);
            
            const matchesType = typeFilter === "all" || method.type === typeFilter;
            
            return matchesSearch && matchesStatus && matchesType;
        });
    }, [paymentMethods, searchTerm, statusFilter, typeFilter]);

    // Principio 2: Relación entre el sistema y el mundo real
    const getTypeIcon = (type) => ({
        "cash": <Banknote size={16} />,
        "card": <CreditCard size={16} />,
        "transfer": <Globe size={16} />,
        "digital": <Smartphone size={16} />,
        "voucher": <Shield size={16} />
    })[type] || <CreditCard size={16} />;

    const getTypeColor = (type) => ({
        "cash": "success",
        "card": "primary",
        "transfer": "secondary",
        "digital": "warning",
        "voucher": "danger"
    })[type] || "default";

    const getStatusColor = (isActive) => isActive ? "success" : "danger";
    const getStatusText = (isActive) => isActive ? "Activo" : "Inactivo";

    // Manejo de formularios - Principio 5: Prevención de errores
    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const resetForm = () => {
        setFormData({
            name: "",
            type: "",
            description: "",
            isActive: true,
            acceptsPartialPayments: false,
            commission: 0,
            minAmount: 0,
            maxAmount: null,
            processingTime: "",
            provider: "",
            icon: ""
        });
    };

    // CRUD Operations - Principio 9: Ayudar a reconocer, diagnosticar y recuperarse de errores
    const handleAdd = () => {
        const newMethod = {
            id: `PAY-${String(paymentMethods.length + 1).padStart(3, '0')}`,
            name: formData.name,
            type: formData.type,
            typeDisplay: getTypeDisplayName(formData.type),
            description: formData.description,
            isActive: formData.isActive,
            acceptsPartialPayments: formData.acceptsPartialPayments,
            commission: parseFloat(formData.commission),
            minAmount: parseFloat(formData.minAmount),
            maxAmount: formData.maxAmount ? parseFloat(formData.maxAmount) : null,
            processingTime: formData.processingTime,
            provider: formData.provider,
            icon: formData.icon || "💳",
            usage: {
                totalTransactions: 0,
                totalAmount: 0,
                lastUsed: "Nunca",
                popularityScore: 0
            },
            createdAt: new Date().toLocaleDateString('es-MX'),
            updatedAt: new Date().toLocaleDateString('es-MX')
        };
        
        setPaymentMethods(prev => [...prev, newMethod]);
        resetForm();
        onAddOpenChange(false);
    };

    const handleEdit = () => {
        setPaymentMethods(prev => prev.map(method => 
            method.id === selectedMethod.id 
                ? {
                    ...method,
                    name: formData.name,
                    type: formData.type,
                    typeDisplay: getTypeDisplayName(formData.type),
                    description: formData.description,
                    isActive: formData.isActive,
                    acceptsPartialPayments: formData.acceptsPartialPayments,
                    commission: parseFloat(formData.commission),
                    minAmount: parseFloat(formData.minAmount),
                    maxAmount: formData.maxAmount ? parseFloat(formData.maxAmount) : null,
                    processingTime: formData.processingTime,
                    provider: formData.provider,
                    icon: formData.icon,
                    updatedAt: new Date().toLocaleDateString('es-MX')
                }
                : method
        ));
        resetForm();
        setSelectedMethod(null);
        onEditOpenChange(false);
    };

    const handleDelete = () => {
        setPaymentMethods(prev => prev.filter(method => method.id !== selectedMethod.id));
        setSelectedMethod(null);
        onDeleteOpenChange(false);
    };

    const getTypeDisplayName = (type) => ({
        "cash": "Efectivo",
        "card": "Tarjeta",
        "transfer": "Transferencia",
        "digital": "Digital",
        "voucher": "Vale"
    })[type] || type;

    // Handlers para abrir modales
    const handleAddClick = () => {
        resetForm();
        onAddOpen();
    };

    const handleEditClick = (method) => {
        setSelectedMethod(method);
        setFormData({
            name: method.name,
            type: method.type,
            description: method.description,
            isActive: method.isActive,
            acceptsPartialPayments: method.acceptsPartialPayments,
            commission: method.commission,
            minAmount: method.minAmount,
            maxAmount: method.maxAmount || "",
            processingTime: method.processingTime,
            provider: method.provider,
            icon: method.icon
        });
        onEditOpen();
    };

    const handleDeleteClick = (method) => {
        setSelectedMethod(method);
        onDeleteOpen();
    };

    const handleDetailClick = (method) => {
        setSelectedMethod(method);
        onDetailOpen();
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header con información contextual - Principio 1: Visibilidad del estado */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Métodos de Pago</h1>
                    <p className="text-small text-default-500 mt-1">
                        Gestión completa de métodos de pago del restaurante
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button 
                        color="primary" 
                        startContent={<Plus size={16} />}
                        onPress={handleAddClick}
                    >
                        Agregar Método
                    </Button>
                    <Button 
                        color="default" 
                        variant="bordered"
                        startContent={<RefreshCw size={16} />}
                        size="sm"
                    >
                        Actualizar
                    </Button>
                </div>
            </div>

            {/* Tarjetas de estadísticas - Principio 1: Visibilidad del estado del sistema */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <Card className="border-l-4 border-l-primary">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Total Métodos</p>
                                <p className="text-2xl font-bold text-primary">{statistics.totalMethods}</p>
                            </div>
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <CreditCard className="text-primary" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-success">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Métodos Activos</p>
                                <p className="text-2xl font-bold text-success">{statistics.activeMethods}</p>
                            </div>
                            <div className="p-2 bg-success/10 rounded-lg">
                                <CheckCircle className="text-success" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-warning">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Total Transacciones</p>
                                <p className="text-xl font-bold text-warning">{statistics.totalTransactions.toLocaleString()}</p>
                            </div>
                            <div className="p-2 bg-warning/10 rounded-lg">
                                <TrendingUp className="text-warning" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Comisión Promedio</p>
                                <p className="text-2xl font-bold text-secondary">{statistics.avgCommission.toFixed(1)}%</p>
                            </div>
                            <div className="p-2 bg-secondary/10 rounded-lg">
                                <Percent className="text-secondary" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>
            </div>

            {/* Controles de filtrado - Principio 3: Control del usuario y libertad */}
            <Card className="mb-6">
                <CardBody className="p-4">
                    <div className="flex flex-col lg:flex-row gap-4">
                        <Input
                            placeholder="Buscar por nombre, proveedor o descripción..."
                            startContent={<Search size={16} />}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="lg:max-w-xs"
                            clearable
                        />
                        
                        <Select
                            placeholder="Filtrar por estado"
                            selectedKeys={[statusFilter]}
                            onSelectionChange={(keys) => setStatusFilter(Array.from(keys)[0])}
                            className="lg:max-w-xs"
                        >
                            <SelectItem key="all">Todos los estados</SelectItem>
                            <SelectItem key="active">Activos</SelectItem>
                            <SelectItem key="inactive">Inactivos</SelectItem>
                        </Select>

                        <Select
                            placeholder="Filtrar por tipo"
                            selectedKeys={[typeFilter]}
                            onSelectionChange={(keys) => setTypeFilter(Array.from(keys)[0])}
                            className="lg:max-w-xs"
                        >
                            <SelectItem key="all">Todos los tipos</SelectItem>
                            <SelectItem key="cash" startContent={<Banknote size={16} />}>Efectivo</SelectItem>
                            <SelectItem key="card" startContent={<CreditCard size={16} />}>Tarjeta</SelectItem>
                            <SelectItem key="transfer" startContent={<Globe size={16} />}>Transferencia</SelectItem>
                            <SelectItem key="digital" startContent={<Smartphone size={16} />}>Digital</SelectItem>
                            <SelectItem key="voucher" startContent={<Shield size={16} />}>Vale</SelectItem>
                        </Select>

                        <div className="flex items-center gap-2 ml-auto">
                            <Chip color="default" variant="flat">
                                {filteredMethods.length} métodos
                            </Chip>
                        </div>
                    </div>
                </CardBody>
            </Card>

            {/* Tabla principal - Principio 6: Reconocer en lugar de recordar */}
            <Card>
                <CardBody className="p-0">
                    <Table 
                        aria-label="Tabla de métodos de pago"
                        classNames={{
                            wrapper: "min-h-[400px]",
                        }}
                    >
                        <TableHeader>
                            <TableColumn>MÉTODO</TableColumn>
                            <TableColumn>TIPO</TableColumn>
                            <TableColumn>PROVEEDOR</TableColumn>
                            <TableColumn>COMISIÓN</TableColumn>
                            <TableColumn>LÍMITES</TableColumn>
                            <TableColumn>ESTADO</TableColumn>
                            <TableColumn>USO</TableColumn>
                            <TableColumn>ACCIONES</TableColumn>
                        </TableHeader>
                        <TableBody items={filteredMethods}>
                            {(method) => (
                                <TableRow key={method.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="text-2xl">{method.icon}</div>
                                            <div>
                                                <p className="font-medium">{method.name}</p>
                                                <p className="text-small text-default-500">{method.id}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Chip 
                                            color={getTypeColor(method.type)} 
                                            variant="flat"
                                            startContent={getTypeIcon(method.type)}
                                        >
                                            {method.typeDisplay}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="text-small font-medium">{method.provider}</p>
                                            <p className="text-tiny text-default-400">{method.processingTime}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1">
                                            <Percent size={14} className="text-default-400" />
                                            <span className="text-small font-medium">{method.commission}%</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="space-y-1">
                                            <div className="text-small">
                                                Min: ${method.minAmount}
                                            </div>
                                            <div className="text-small">
                                                Max: {method.maxAmount ? `$${method.maxAmount.toLocaleString()}` : 'Sin límite'}
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Chip 
                                            color={getStatusColor(method.isActive)} 
                                            variant="flat" 
                                            size="sm"
                                        >
                                            {getStatusText(method.isActive)}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div className="space-y-1">
                                            <div className="text-small font-medium">
                                                {method.usage.totalTransactions} transacciones
                                            </div>
                                            <div className="text-tiny text-default-400">
                                                ${method.usage.totalAmount.toLocaleString()}
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1">
                                            <Tooltip content="Ver detalle">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    onPress={() => handleDetailClick(method)}
                                                >
                                                    <Eye size={16} />
                                                </Button>
                                            </Tooltip>
                                            <Tooltip content="Editar">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    onPress={() => handleEditClick(method)}
                                                >
                                                    <Edit size={16} />
                                                </Button>
                                            </Tooltip>
                                            <Tooltip content="Eliminar">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    color="danger"
                                                    onPress={() => handleDeleteClick(method)}
                                                >
                                                    <Trash2 size={16} />
                                                </Button>
                                            </Tooltip>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardBody>
            </Card>

            {/* Modal para agregar método - Principio 7: Flexibilidad y eficiencia de uso */}
            <Modal isOpen={isAddOpen} onOpenChange={onAddOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <Plus size={20} />
                                    <span>Agregar Nuevo Método de Pago</span>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Nombre del método"
                                            placeholder="Ej: Tarjeta de Crédito"
                                            value={formData.name}
                                            onChange={(e) => handleInputChange('name', e.target.value)}
                                            variant="bordered"
                                            isRequired
                                        />
                                        <Select
                                            label="Tipo de método"
                                            placeholder="Seleccione un tipo"
                                            selectedKeys={formData.type ? [formData.type] : []}
                                            onSelectionChange={(keys) => handleInputChange('type', Array.from(keys)[0])}
                                            variant="bordered"
                                            isRequired
                                        >
                                            <SelectItem key="cash" startContent={<Banknote size={16} />}>Efectivo</SelectItem>
                                            <SelectItem key="card" startContent={<CreditCard size={16} />}>Tarjeta</SelectItem>
                                            <SelectItem key="transfer" startContent={<Globe size={16} />}>Transferencia</SelectItem>
                                            <SelectItem key="digital" startContent={<Smartphone size={16} />}>Digital</SelectItem>
                                            <SelectItem key="voucher" startContent={<Shield size={16} />}>Vale</SelectItem>
                                        </Select>
                                    </div>
                                    
                                    <Textarea
                                        label="Descripción"
                                        placeholder="Descripción del método de pago..."
                                        value={formData.description}
                                        onChange={(e) => handleInputChange('description', e.target.value)}
                                        variant="bordered"
                                    />
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Proveedor"
                                            placeholder="Ej: PayPal, Stripe"
                                            value={formData.provider}
                                            onChange={(e) => handleInputChange('provider', e.target.value)}
                                            variant="bordered"
                                        />
                                        <Input
                                            label="Emoji/Icono"
                                            placeholder="💳"
                                            value={formData.icon}
                                            onChange={(e) => handleInputChange('icon', e.target.value)}
                                            variant="bordered"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <Input
                                            label="Comisión (%)"
                                            placeholder="0"
                                            value={formData.commission}
                                            onChange={(e) => handleInputChange('commission', e.target.value)}
                                            variant="bordered"
                                            type="number"
                                            min="0"
                                            max="100"
                                            step="0.1"
                                            startContent={<Percent size={16} />}
                                        />
                                        <Input
                                            label="Monto mínimo"
                                            placeholder="0"
                                            value={formData.minAmount}
                                            onChange={(e) => handleInputChange('minAmount', e.target.value)}
                                            variant="bordered"
                                            type="number"
                                            min="0"
                                            startContent={<DollarSign size={16} />}
                                        />
                                        <Input
                                            label="Monto máximo"
                                            placeholder="Sin límite"
                                            value={formData.maxAmount}
                                            onChange={(e) => handleInputChange('maxAmount', e.target.value)}
                                            variant="bordered"
                                            type="number"
                                            min="0"
                                            startContent={<DollarSign size={16} />}
                                        />
                                    </div>

                                    <Input
                                        label="Tiempo de procesamiento"
                                        placeholder="Ej: Inmediato, 1-2 minutos"
                                        value={formData.processingTime}
                                        onChange={(e) => handleInputChange('processingTime', e.target.value)}
                                        variant="bordered"
                                        startContent={<Clock size={16} />}
                                    />

                                    <div className="flex gap-6">
                                        <Switch
                                            isSelected={formData.isActive}
                                            onValueChange={(value) => handleInputChange('isActive', value)}
                                        >
                                            Método activo
                                        </Switch>
                                        <Switch
                                            isSelected={formData.acceptsPartialPayments}
                                            onValueChange={(value) => handleInputChange('acceptsPartialPayments', value)}
                                        >
                                            Acepta pagos parciales
                                        </Switch>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="primary" onPress={handleAdd}>
                                    Agregar Método
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal para editar método - Similar al de agregar */}
            <Modal isOpen={isEditOpen} onOpenChange={onEditOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <Edit size={20} />
                                    <span>Editar Método de Pago</span>
                                </div>
                                <p className="text-small text-default-500">
                                    {selectedMethod?.name} - {selectedMethod?.id}
                                </p>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Nombre del método"
                                            placeholder="Ej: Tarjeta de Crédito"
                                            value={formData.name}
                                            onChange={(e) => handleInputChange('name', e.target.value)}
                                            variant="bordered"
                                            isRequired
                                        />
                                        <Select
                                            label="Tipo de método"
                                            placeholder="Seleccione un tipo"
                                            selectedKeys={formData.type ? [formData.type] : []}
                                            onSelectionChange={(keys) => handleInputChange('type', Array.from(keys)[0])}
                                            variant="bordered"
                                            isRequired
                                        >
                                            <SelectItem key="cash" startContent={<Banknote size={16} />}>Efectivo</SelectItem>
                                            <SelectItem key="card" startContent={<CreditCard size={16} />}>Tarjeta</SelectItem>
                                            <SelectItem key="transfer" startContent={<Globe size={16} />}>Transferencia</SelectItem>
                                            <SelectItem key="digital" startContent={<Smartphone size={16} />}>Digital</SelectItem>
                                            <SelectItem key="voucher" startContent={<Shield size={16} />}>Vale</SelectItem>
                                        </Select>
                                    </div>
                                    
                                    <Textarea
                                        label="Descripción"
                                        placeholder="Descripción del método de pago..."
                                        value={formData.description}
                                        onChange={(e) => handleInputChange('description', e.target.value)}
                                        variant="bordered"
                                    />
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Proveedor"
                                            placeholder="Ej: PayPal, Stripe"
                                            value={formData.provider}
                                            onChange={(e) => handleInputChange('provider', e.target.value)}
                                            variant="bordered"
                                        />
                                        <Input
                                            label="Emoji/Icono"
                                            placeholder="💳"
                                            value={formData.icon}
                                            onChange={(e) => handleInputChange('icon', e.target.value)}
                                            variant="bordered"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <Input
                                            label="Comisión (%)"
                                            placeholder="0"
                                            value={formData.commission}
                                            onChange={(e) => handleInputChange('commission', e.target.value)}
                                            variant="bordered"
                                            type="number"
                                            min="0"
                                            max="100"
                                            step="0.1"
                                            startContent={<Percent size={16} />}
                                        />
                                        <Input
                                            label="Monto mínimo"
                                            placeholder="0"
                                            value={formData.minAmount}
                                            onChange={(e) => handleInputChange('minAmount', e.target.value)}
                                            variant="bordered"
                                            type="number"
                                            min="0"
                                            startContent={<DollarSign size={16} />}
                                        />
                                        <Input
                                            label="Monto máximo"
                                            placeholder="Sin límite"
                                            value={formData.maxAmount}
                                            onChange={(e) => handleInputChange('maxAmount', e.target.value)}
                                            variant="bordered"
                                            type="number"
                                            min="0"
                                            startContent={<DollarSign size={16} />}
                                        />
                                    </div>

                                    <Input
                                        label="Tiempo de procesamiento"
                                        placeholder="Ej: Inmediato, 1-2 minutos"
                                        value={formData.processingTime}
                                        onChange={(e) => handleInputChange('processingTime', e.target.value)}
                                        variant="bordered"
                                        startContent={<Clock size={16} />}
                                    />

                                    <div className="flex gap-6">
                                        <Switch
                                            isSelected={formData.isActive}
                                            onValueChange={(value) => handleInputChange('isActive', value)}
                                        >
                                            Método activo
                                        </Switch>
                                        <Switch
                                            isSelected={formData.acceptsPartialPayments}
                                            onValueChange={(value) => handleInputChange('acceptsPartialPayments', value)}
                                        >
                                            Acepta pagos parciales
                                        </Switch>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="primary" onPress={handleEdit}>
                                    Guardar Cambios
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal de confirmación de eliminación - Principio 5: Prevención de errores */}
            <Modal isOpen={isDeleteOpen} onOpenChange={onDeleteOpenChange}>
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <AlertTriangle className="text-danger" size={20} />
                                    <span>Confirmar Eliminación</span>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                <p>¿Está seguro que desea eliminar el método de pago:</p>
                                <div className="p-3 bg-danger-50 rounded-lg mt-2">
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl">{selectedMethod?.icon}</span>
                                        <div>
                                            <p className="font-medium">{selectedMethod?.name}</p>
                                            <p className="text-small text-default-500">{selectedMethod?.provider}</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-small text-default-500 mt-2">
                                    Esta acción no se puede deshacer. Se perderán todos los datos asociados.
                                </p>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="default" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="danger" onPress={handleDelete}>
                                    Eliminar Método
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal de detalle - Principio 8: Diseño estético y minimalista */}
            <Modal isOpen={isDetailOpen} onOpenChange={onDetailOpenChange} size="3xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-3">
                                    <span className="text-3xl">{selectedMethod?.icon}</span>
                                    <div>
                                        <h3 className="text-lg font-semibold">{selectedMethod?.name}</h3>
                                        <p className="text-small text-default-500">
                                            {selectedMethod?.typeDisplay} - {selectedMethod?.id}
                                        </p>
                                    </div>
                                    <div className="ml-auto">
                                        <Chip 
                                            color={getStatusColor(selectedMethod?.isActive)} 
                                            variant="flat"
                                        >
                                            {getStatusText(selectedMethod?.isActive)}
                                        </Chip>
                                    </div>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                {selectedMethod && (
                                    <div className="space-y-6">
                                        {/* Información general */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Card>
                                                <CardBody className="p-4">
                                                    <div className="flex items-center gap-3 mb-3">
                                                        <CreditCard className="text-primary" size={20} />
                                                        <h4 className="font-medium">Información General</h4>
                                                    </div>
                                                    <div className="space-y-3">
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Proveedor:</span>
                                                            <span className="text-small font-medium">{selectedMethod.provider}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Tipo:</span>
                                                            <Chip color={getTypeColor(selectedMethod.type)} variant="flat" size="sm">
                                                                {selectedMethod.typeDisplay}
                                                            </Chip>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Procesamiento:</span>
                                                            <span className="text-small font-medium">{selectedMethod.processingTime}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Pagos parciales:</span>
                                                            <Chip color={selectedMethod.acceptsPartialPayments ? "success" : "default"} variant="flat" size="sm">
                                                                {selectedMethod.acceptsPartialPayments ? "Sí" : "No"}
                                                            </Chip>
                                                        </div>
                                                    </div>
                                                </CardBody>
                                            </Card>

                                            <Card>
                                                <CardBody className="p-4">
                                                    <div className="flex items-center gap-3 mb-3">
                                                        <DollarSign className="text-success" size={20} />
                                                        <h4 className="font-medium">Configuración Financiera</h4>
                                                    </div>
                                                    <div className="space-y-3">
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Comisión:</span>
                                                            <span className="text-small font-bold text-warning">{selectedMethod.commission}%</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Monto mínimo:</span>
                                                            <span className="text-small font-medium">${selectedMethod.minAmount}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Monto máximo:</span>
                                                            <span className="text-small font-medium">
                                                                {selectedMethod.maxAmount ? `$${selectedMethod.maxAmount.toLocaleString()}` : 'Sin límite'}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </CardBody>
                                            </Card>
                                        </div>

                                        {/* Estadísticas de uso */}
                                        <Card>
                                            <CardBody className="p-4">
                                                <div className="flex items-center gap-3 mb-4">
                                                    <TrendingUp className="text-warning" size={20} />
                                                    <h4 className="font-medium">Estadísticas de Uso</h4>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                    <div className="text-center p-3 bg-primary-50 rounded-lg">
                                                        <p className="text-small text-primary-600">Total Transacciones</p>
                                                        <p className="text-xl font-bold text-primary">{selectedMethod.usage.totalTransactions.toLocaleString()}</p>
                                                    </div>
                                                    <div className="text-center p-3 bg-success-50 rounded-lg">
                                                        <p className="text-small text-success-600">Monto Total</p>
                                                        <p className="text-xl font-bold text-success">${selectedMethod.usage.totalAmount.toLocaleString()}</p>
                                                    </div>
                                                    <div className="text-center p-3 bg-warning-50 rounded-lg">
                                                        <p className="text-small text-warning-600">Popularidad</p>
                                                        <p className="text-xl font-bold text-warning">{selectedMethod.usage.popularityScore}%</p>
                                                    </div>
                                                </div>
                                                <Divider className="my-4" />
                                                <div className="flex justify-between text-small">
                                                    <span className="text-default-500">Última vez usado:</span>
                                                    <span className="font-medium">{selectedMethod.usage.lastUsed}</span>
                                                </div>
                                            </CardBody>
                                        </Card>

                                        {/* Descripción */}
                                        <Card>
                                            <CardBody className="p-4">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <Settings className="text-secondary" size={20} />
                                                    <h4 className="font-medium">Descripción</h4>
                                                </div>
                                                <p className="text-default-600">{selectedMethod.description}</p>
                                            </CardBody>
                                        </Card>

                                        {/* Fechas */}
                                        <div className="flex justify-between text-small text-default-500">
                                            <span>Creado: {selectedMethod.createdAt}</span>
                                            <span>Actualizado: {selectedMethod.updatedAt}</span>
                                        </div>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cerrar
                                </Button>
                                <Button color="primary" onPress={() => {
                                    onClose();
                                    handleEditClick(selectedMethod);
                                }}>
                                    Editar Método
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}
