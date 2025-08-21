import { 
    Card, 
    CardBody, 
    CardHeader, 
    Button, 
    Chip,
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
    Textarea,
    Divider
} from "@heroui/react";
import { useState, useMemo } from "react";
import { 
    Search,
    Plus,
    Edit,
    Trash2,
    Eye,
    AlertTriangle,
    CheckCircle,
    XCircle,
    Clock,
    TrendingUp,
    TrendingDown,
    RefreshCw,
    Download,
    Calendar,
    DollarSign,
    Package,
    Utensils,
    Coffee,
    Pizza,
    Salad,
    Scale,
    FileText,
    User,
    RotateCcw,
    Activity,
    PieChart
} from "lucide-react";

export default function ProductDisposal(){
    // Principio 1: Visibilidad del estado del sistema - Estados para modales
    const { isOpen: isAddOpen, onOpen: onAddOpen, onOpenChange: onAddOpenChange } = useDisclosure();
    const { isOpen: isEditOpen, onOpen: onEditOpen, onOpenChange: onEditOpenChange } = useDisclosure();
    const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onOpenChange: onDeleteOpenChange } = useDisclosure();
    const { isOpen: isDetailOpen, onOpen: onDetailOpen, onOpenChange: onDetailOpenChange } = useDisclosure();
    
    const [selectedDisposal, setSelectedDisposal] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [reasonFilter, setReasonFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    
    const [formData, setFormData] = useState({
        productName: "",
        category: "",
        quantity: "",
        unit: "",
        reason: "",
        description: "",
        unitCost: "",
        responsiblePerson: "",
        location: "",
        disposalDate: "",
        status: "pending"
    });

    // Mock data para mermas - Principio 1: Visibilidad del estado del sistema
    const [disposals, setDisposals] = useState([
        {
            id: "DISP-001",
            productName: "Pollo a la Plancha",
            category: "carnes-aves",
            categoryDisplay: "Carnes y Aves",
            quantity: 2.5,
            unit: "kg",
            reason: "expiration",
            reasonDisplay: "Vencimiento",
            description: "Producto vencido encontrado durante inspección matutina",
            unitCost: 45.00,
            totalLoss: 112.50,
            responsiblePerson: "Ana García",
            location: "Cocina Principal - Refrigerador 1",
            disposalDate: "2025-08-17",
            reportedDate: "2025-08-17 08:30",
            status: "confirmed",
            statusDisplay: "Confirmada",
            priority: "high",
            createdBy: "chef001",
            approvedBy: "manager001"
        },
        {
            id: "DISP-002",
            productName: "Ensalada César",
            category: "ensaladas",
            categoryDisplay: "Ensaladas",
            quantity: 3,
            unit: "porciones",
            reason: "preparation_error",
            reasonDisplay: "Error de Preparación",
            description: "Ensalada preparada con ingredientes incorrectos, no se puede servir",
            unitCost: 125.00,
            totalLoss: 375.00,
            responsiblePerson: "Carlos Ruiz",
            location: "Estación de Ensaladas",
            disposalDate: "2025-08-16",
            reportedDate: "2025-08-16 14:15",
            status: "pending",
            statusDisplay: "Pendiente",
            priority: "medium",
            createdBy: "cook002",
            approvedBy: null
        },
        {
            id: "DISP-003",
            productName: "Pizza Margarita",
            category: "pizzas",
            categoryDisplay: "Pizzas",
            quantity: 1,
            unit: "pizza",
            reason: "customer_return",
            reasonDisplay: "Devolución Cliente",
            description: "Cliente devolvió pizza por temperatura inadecuada",
            unitCost: 195.00,
            totalLoss: 195.00,
            responsiblePerson: "María López",
            location: "Área de Servicio",
            disposalDate: "2025-08-16",
            reportedDate: "2025-08-16 19:45",
            status: "confirmed",
            statusDisplay: "Confirmada",
            priority: "low",
            createdBy: "waiter001",
            approvedBy: "manager001"
        },
        {
            id: "DISP-004",
            productName: "Leche Entera",
            category: "lacteos",
            categoryDisplay: "Lácteos",
            quantity: 2,
            unit: "litros",
            reason: "contamination",
            reasonDisplay: "Contaminación",
            description: "Leche con olor extraño, posible contaminación durante almacenamiento",
            unitCost: 25.00,
            totalLoss: 50.00,
            responsiblePerson: "Pedro Sánchez",
            location: "Almacén Refrigerado",
            disposalDate: "2025-08-15",
            reportedDate: "2025-08-15 07:20",
            status: "confirmed",
            statusDisplay: "Confirmada",
            priority: "high",
            createdBy: "storage001",
            approvedBy: "manager001"
        },
        {
            id: "DISP-005",
            productName: "Café Americano",
            category: "bebidas",
            categoryDisplay: "Bebidas",
            quantity: 12,
            unit: "tazas",
            reason: "overproduction",
            reasonDisplay: "Sobreproducción",
            description: "Café preparado en exceso durante turno de la mañana",
            unitCost: 35.00,
            totalLoss: 420.00,
            responsiblePerson: "Luis Morales",
            location: "Barra de Café",
            disposalDate: "2025-08-15",
            reportedDate: "2025-08-15 11:30",
            status: "pending",
            statusDisplay: "Pendiente",
            priority: "low",
            createdBy: "barista001",
            approvedBy: null
        },
        {
            id: "DISP-006",
            productName: "Tomates Roma",
            category: "verduras-frutas",
            categoryDisplay: "Verduras y Frutas",
            quantity: 1.8,
            unit: "kg",
            reason: "quality_degradation",
            reasonDisplay: "Deterioro de Calidad",
            description: "Tomates con manchas negras y textura blanda, no aptos para consumo",
            unitCost: 22.00,
            totalLoss: 39.60,
            responsiblePerson: "Elena Vargas",
            location: "Almacén de Vegetales",
            disposalDate: "2025-08-14",
            reportedDate: "2025-08-14 16:10",
            status: "confirmed",
            statusDisplay: "Confirmada",
            priority: "medium",
            createdBy: "prep001",
            approvedBy: "chef001"
        },
        {
            id: "DISP-007",
            productName: "Brownie con Helado",
            category: "postres",
            categoryDisplay: "Postres",
            quantity: 4,
            unit: "porciones",
            reason: "dropped",
            reasonDisplay: "Caída Accidental",
            description: "Postres se cayeron al suelo durante el servicio",
            unitCost: 75.00,
            totalLoss: 300.00,
            responsiblePerson: "Roberto Kim",
            location: "Cocina - Área de Postres",
            disposalDate: "2025-08-14",
            reportedDate: "2025-08-14 20:15",
            status: "confirmed",
            statusDisplay: "Confirmada",
            priority: "low",
            createdBy: "pastry001",
            approvedBy: "chef001"
        }
    ]);

    // Principio 2: Coincidencia entre el sistema y el mundo real - Razones comprensibles
    const disposalReasons = [
        { key: "expiration", label: "Vencimiento", icon: <Clock className="w-4 h-4" />, color: "danger" },
        { key: "quality_degradation", label: "Deterioro de Calidad", icon: <TrendingDown className="w-4 h-4" />, color: "warning" },
        { key: "contamination", label: "Contaminación", icon: <AlertTriangle className="w-4 h-4" />, color: "danger" },
        { key: "preparation_error", label: "Error de Preparación", icon: <Utensils className="w-4 h-4" />, color: "warning" },
        { key: "overproduction", label: "Sobreproducción", icon: <TrendingUp className="w-4 h-4" />, color: "primary" },
        { key: "customer_return", label: "Devolución Cliente", icon: <RotateCcw className="w-4 h-4" />, color: "secondary" },
        { key: "dropped", label: "Caída Accidental", icon: <Activity className="w-4 h-4" />, color: "warning" },
        { key: "equipment_failure", label: "Falla de Equipo", icon: <AlertTriangle className="w-4 h-4" />, color: "danger" },
        { key: "other", label: "Otro", icon: <FileText className="w-4 h-4" />, color: "default" }
    ];

    const categories = [
        { key: "carnes-aves", label: "Carnes y Aves" },
        { key: "lacteos", label: "Lácteos" },
        { key: "verduras-frutas", label: "Verduras y Frutas" },
        { key: "bebidas", label: "Bebidas" },
        { key: "pizzas", label: "Pizzas" },
        { key: "ensaladas", label: "Ensaladas" },
        { key: "postres", label: "Postres" },
        { key: "harinas-granos", label: "Harinas y Granos" },
        { key: "condimentos", label: "Condimentos" }
    ];

    const units = [
        { key: "kg", label: "Kilogramos" },
        { key: "g", label: "Gramos" },
        { key: "litros", label: "Litros" },
        { key: "ml", label: "Mililitros" },
        { key: "porciones", label: "Porciones" },
        { key: "piezas", label: "Piezas" },
        { key: "pizza", label: "Pizza" },
        { key: "tazas", label: "Tazas" }
    ];

    // Principio 3: Control y libertad del usuario - Filtrado flexible
    const filteredDisposals = useMemo(() => {
        return disposals.filter(disposal => {
            const matchesSearch = disposal.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                disposal.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                disposal.responsiblePerson.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesCategory = categoryFilter === "all" || disposal.category === categoryFilter;
            const matchesReason = reasonFilter === "all" || disposal.reason === reasonFilter;
            const matchesStatus = statusFilter === "all" || disposal.status === statusFilter;
            
            return matchesSearch && matchesCategory && matchesReason && matchesStatus;
        });
    }, [disposals, searchTerm, categoryFilter, reasonFilter, statusFilter]);

    // Cálculos para estadísticas - Principio 1: Visibilidad del estado del sistema
    const totalLoss = useMemo(() => {
        return filteredDisposals.reduce((sum, disposal) => sum + disposal.totalLoss, 0);
    }, [filteredDisposals]);

    const todayDisposals = useMemo(() => {
        const today = new Date().toISOString().split('T')[0];
        return disposals.filter(d => d.disposalDate === today);
    }, [disposals]);

    const pendingDisposals = useMemo(() => {
        return disposals.filter(d => d.status === "pending");
    }, [disposals]);

    const topReasons = useMemo(() => {
        const reasonCount = disposals.reduce((acc, disposal) => {
            acc[disposal.reason] = (acc[disposal.reason] || 0) + 1;
            return acc;
        }, {});
        
        return Object.entries(reasonCount)
            .sort(([,a], [,b]) => b - a)
            .slice(0, 3);
    }, [disposals]);

    // Principio 4: Consistencia y estándares - Funciones consistentes
    const handleAdd = () => {
        onAddOpen();
        setFormData({
            productName: "",
            category: "",
            quantity: "",
            unit: "",
            reason: "",
            description: "",
            unitCost: "",
            responsiblePerson: "",
            location: "",
            disposalDate: new Date().toISOString().split('T')[0],
            status: "pending"
        });
    };

    const handleEdit = (disposal) => {
        setSelectedDisposal(disposal);
        setFormData({
            productName: disposal.productName,
            category: disposal.category,
            quantity: disposal.quantity.toString(),
            unit: disposal.unit,
            reason: disposal.reason,
            description: disposal.description,
            unitCost: disposal.unitCost.toString(),
            responsiblePerson: disposal.responsiblePerson,
            location: disposal.location,
            disposalDate: disposal.disposalDate,
            status: disposal.status
        });
        onEditOpen();
    };

    const handleDelete = (disposal) => {
        setSelectedDisposal(disposal);
        onDeleteOpen();
    };

    const handleDetail = (disposal) => {
        setSelectedDisposal(disposal);
        onDetailOpen();
    };

    // Principio 5: Prevención de errores - Validación de formulario
    const validateForm = () => {
        return formData.productName.trim() !== "" &&
               formData.category !== "" &&
               formData.quantity !== "" &&
               formData.unit !== "" &&
               formData.reason !== "" &&
               formData.unitCost !== "" &&
               formData.responsiblePerson.trim() !== "" &&
               formData.disposalDate !== "";
    };

    const handleSave = () => {
        if (!validateForm()) {
            alert("Por favor complete todos los campos requeridos");
            return;
        }

        const newDisposal = {
            id: selectedDisposal ? selectedDisposal.id : `DISP-${String(disposals.length + 1).padStart(3, '0')}`,
            productName: formData.productName,
            category: formData.category,
            categoryDisplay: categories.find(c => c.key === formData.category)?.label || formData.category,
            quantity: parseFloat(formData.quantity),
            unit: formData.unit,
            reason: formData.reason,
            reasonDisplay: disposalReasons.find(r => r.key === formData.reason)?.label || formData.reason,
            description: formData.description,
            unitCost: parseFloat(formData.unitCost),
            totalLoss: parseFloat(formData.quantity) * parseFloat(formData.unitCost),
            responsiblePerson: formData.responsiblePerson,
            location: formData.location,
            disposalDate: formData.disposalDate,
            reportedDate: selectedDisposal ? selectedDisposal.reportedDate : new Date().toISOString(),
            status: formData.status,
            statusDisplay: formData.status === "pending" ? "Pendiente" : "Confirmada",
            priority: formData.reason === "expiration" || formData.reason === "contamination" ? "high" : "medium",
            createdBy: "user001",
            approvedBy: formData.status === "confirmed" ? "manager001" : null
        };

        if (selectedDisposal) {
            setDisposals(disposals.map(d => d.id === selectedDisposal.id ? newDisposal : d));
        } else {
            setDisposals([...disposals, newDisposal]);
        }

        onAddOpenChange();
        onEditOpenChange();
    };

    const confirmDelete = () => {
        setDisposals(disposals.filter(d => d.id !== selectedDisposal.id));
        onDeleteOpenChange();
    };

    // Principio 6: Reconocimiento en lugar de recuerdo - Iconos y colores intuitivos
    const getStatusColor = (status) => {
        switch(status) {
            case "confirmed": return "success";
            case "pending": return "warning";
            default: return "default";
        }
    };

    const getPriorityColor = (priority) => {
        switch(priority) {
            case "high": return "danger";
            case "medium": return "warning";
            case "low": return "primary";
            default: return "default";
        }
    };

    const getReasonInfo = (reasonKey) => {
        return disposalReasons.find(r => r.key === reasonKey) || disposalReasons[disposalReasons.length - 1];
    };

    const getCategoryIcon = (category) => {
        const iconMap = {
            "carnes-aves": <Utensils className="w-4 h-4" />,
            "bebidas": <Coffee className="w-4 h-4" />,
            "pizzas": <Pizza className="w-4 h-4" />,
            "ensaladas": <Salad className="w-4 h-4" />,
            "postres": <Coffee className="w-4 h-4" />,
        };
        return iconMap[category] || <Package className="w-4 h-4" />;
    };

    return(
        <div className="p-6 max-w-7xl mx-auto">
            {/* Principio 1: Visibilidad del estado del sistema - Header con información clara */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Control de Mermas</h1>
                    <p className="text-gray-600 mt-1">
                        Registra y monitorea las pérdidas de productos para optimizar costos
                    </p>
                </div>
                <Button
                    color="primary"
                    startContent={<Plus className="w-4 h-4" />}
                    onPress={handleAdd}
                >
                    Registrar Merma
                </Button>
            </div>

            {/* Estadísticas principales - Principio 1: Visibilidad del estado del sistema */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card>
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Mermas Hoy</p>
                                <p className="text-2xl font-bold text-gray-900">{todayDisposals.length}</p>
                                <p className="text-xs text-gray-500 mt-1">
                                    ${todayDisposals.reduce((sum, d) => sum + d.totalLoss, 0).toLocaleString()}
                                </p>
                            </div>
                            <Calendar className="w-8 h-8 text-blue-500" />
                        </div>
                    </CardBody>
                </Card>

                <Card>
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Pendientes</p>
                                <p className="text-2xl font-bold text-orange-500">{pendingDisposals.length}</p>
                                <p className="text-xs text-gray-500 mt-1">Requieren aprobación</p>
                            </div>
                            <Clock className="w-8 h-8 text-orange-500" />
                        </div>
                    </CardBody>
                </Card>

                <Card>
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Pérdida Total</p>
                                <p className="text-2xl font-bold text-red-500">
                                    ${totalLoss.toLocaleString()}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">Filtros aplicados</p>
                            </div>
                            <DollarSign className="w-8 h-8 text-red-500" />
                        </div>
                    </CardBody>
                </Card>

                <Card>
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Principal Causa</p>
                                <p className="text-sm font-bold text-gray-900">
                                    {topReasons.length > 0 ? 
                                        disposalReasons.find(r => r.key === topReasons[0][0])?.label : 
                                        "N/A"
                                    }
                                </p>
                                <p className="text-xs text-gray-500 mt-1">
                                    {topReasons.length > 0 ? `${topReasons[0][1]} casos` : "Sin datos"}
                                </p>
                            </div>
                            <PieChart className="w-8 h-8 text-purple-500" />
                        </div>
                    </CardBody>
                </Card>
            </div>

            {/* Filtros - Principio 3: Control y libertad del usuario */}
            <Card className="mb-6">
                <CardBody className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                        <Input
                            placeholder="Buscar mermas..."
                            startContent={<Search className="w-4 h-4 text-gray-400" />}
                            value={searchTerm}
                            onValueChange={setSearchTerm}
                            isClearable
                        />
                        
                        <Select
                            placeholder="Todas las categorías"
                            selectedKeys={categoryFilter !== "all" ? [categoryFilter] : []}
                            onSelectionChange={(keys) => setCategoryFilter(keys.size > 0 ? Array.from(keys)[0] : "all")}
                        >
                            <SelectItem key="all">Todas las categorías</SelectItem>
                            {categories.map((category) => (
                                <SelectItem key={category.key}>{category.label}</SelectItem>
                            ))}
                        </Select>

                        <Select
                            placeholder="Todas las razones"
                            selectedKeys={reasonFilter !== "all" ? [reasonFilter] : []}
                            onSelectionChange={(keys) => setReasonFilter(keys.size > 0 ? Array.from(keys)[0] : "all")}
                        >
                            <SelectItem key="all">Todas las razones</SelectItem>
                            {disposalReasons.map((reason) => (
                                <SelectItem key={reason.key}>{reason.label}</SelectItem>
                            ))}
                        </Select>

                        <Select
                            placeholder="Todos los estados"
                            selectedKeys={statusFilter !== "all" ? [statusFilter] : []}
                            onSelectionChange={(keys) => setStatusFilter(keys.size > 0 ? Array.from(keys)[0] : "all")}
                        >
                            <SelectItem key="all">Todos los estados</SelectItem>
                            <SelectItem key="pending">Pendiente</SelectItem>
                            <SelectItem key="confirmed">Confirmada</SelectItem>
                        </Select>

                        <div className="flex gap-2">
                            <Tooltip content="Actualizar datos">
                                <Button isIconOnly variant="flat">
                                    <RefreshCw className="w-4 h-4" />
                                </Button>
                            </Tooltip>
                            <Tooltip content="Exportar reporte">
                                <Button isIconOnly variant="flat">
                                    <Download className="w-4 h-4" />
                                </Button>
                            </Tooltip>
                        </div>
                    </div>
                </CardBody>
            </Card>

            {/* Tabla de mermas - Principio 8: Diseño estético y minimalista */}
            <Card>
                <CardHeader className="pb-3">
                    <div className="flex justify-between items-center w-full">
                        <div className="flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-orange-500" />
                            <span className="font-semibold">Registro de Mermas</span>
                            <Chip size="sm" variant="flat">
                                {filteredDisposals.length} registros
                            </Chip>
                        </div>
                    </div>
                </CardHeader>
                <CardBody className="px-0">
                    <Table aria-label="Tabla de mermas">
                        <TableHeader>
                            <TableColumn>PRODUCTO</TableColumn>
                            <TableColumn>CANTIDAD</TableColumn>
                            <TableColumn>RAZÓN</TableColumn>
                            <TableColumn>PÉRDIDA</TableColumn>
                            <TableColumn>RESPONSABLE</TableColumn>
                            <TableColumn>FECHA</TableColumn>
                            <TableColumn>ESTADO</TableColumn>
                            <TableColumn>ACCIONES</TableColumn>
                        </TableHeader>
                        <TableBody items={filteredDisposals}>
                            {(disposal) => (
                                <TableRow key={disposal.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="bg-gray-100 rounded-lg p-2">
                                                {getCategoryIcon(disposal.category)}
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900">{disposal.productName}</p>
                                                <p className="text-sm text-gray-500">{disposal.categoryDisplay}</p>
                                                {disposal.location && (
                                                    <p className="text-xs text-gray-400">{disposal.location}</p>
                                                )}
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Scale className="w-4 h-4 text-gray-500" />
                                            <div>
                                                <p className="font-medium">{disposal.quantity} {disposal.unit}</p>
                                                <p className="text-xs text-gray-500">
                                                    ${disposal.unitCost}/{disposal.unit}
                                                </p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            color={getReasonInfo(disposal.reason).color}
                                            variant="flat"
                                            size="sm"
                                            startContent={getReasonInfo(disposal.reason).icon}
                                        >
                                            {disposal.reasonDisplay}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="font-bold text-red-600">
                                                -${disposal.totalLoss.toLocaleString()}
                                            </p>
                                            <Chip
                                                size="sm"
                                                color={getPriorityColor(disposal.priority)}
                                                variant="dot"
                                            >
                                                {disposal.priority === "high" ? "Alta" :
                                                 disposal.priority === "medium" ? "Media" : "Baja"}
                                            </Chip>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <User className="w-4 h-4 text-gray-500" />
                                            <div>
                                                <p className="text-sm font-medium">{disposal.responsiblePerson}</p>
                                                <p className="text-xs text-gray-500">
                                                    {new Date(disposal.reportedDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                                                </p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="text-sm font-medium">
                                                {new Date(disposal.disposalDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            color={getStatusColor(disposal.status)}
                                            variant="flat"
                                            size="sm"
                                            startContent={
                                                disposal.status === "confirmed" ? 
                                                <CheckCircle className="w-3 h-3" /> : 
                                                <Clock className="w-3 h-3" />
                                            }
                                        >
                                            {disposal.statusDisplay}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1">
                                            <Tooltip content="Ver detalles">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="flat"
                                                    onPress={() => handleDetail(disposal)}
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </Button>
                                            </Tooltip>
                                            <Tooltip content="Editar">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="flat"
                                                    onPress={() => handleEdit(disposal)}
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </Button>
                                            </Tooltip>
                                            <Tooltip content="Eliminar">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="flat"
                                                    color="danger"
                                                    onPress={() => handleDelete(disposal)}
                                                >
                                                    <Trash2 className="w-4 h-4" />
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

            {/* Modal Agregar/Editar - Principio 5: Prevención de errores */}
            <Modal 
                isOpen={isAddOpen || isEditOpen} 
                onOpenChange={isAddOpen ? onAddOpenChange : onEditOpenChange}
                size="2xl"
                scrollBehavior="inside"
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <h3>{selectedDisposal ? "Editar Registro de Merma" : "Registrar Nueva Merma"}</h3>
                                <p className="text-sm text-gray-500 font-normal">
                                    {selectedDisposal ? "Modifica la información de la merma" : "Completa los datos de la pérdida de producto"}
                                </p>
                            </ModalHeader>
                            <ModalBody>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input
                                        label="Nombre del Producto"
                                        placeholder="Ej: Pollo a la Plancha"
                                        value={formData.productName}
                                        onValueChange={(value) => setFormData({...formData, productName: value})}
                                        isRequired
                                    />
                                    
                                    <Select
                                        label="Categoría"
                                        placeholder="Selecciona categoría"
                                        selectedKeys={formData.category ? [formData.category] : []}
                                        onSelectionChange={(keys) => setFormData({...formData, category: Array.from(keys)[0] || ""})}
                                        isRequired
                                    >
                                        {categories.map((category) => (
                                            <SelectItem key={category.key}>{category.label}</SelectItem>
                                        ))}
                                    </Select>

                                    <Input
                                        label="Cantidad Perdida"
                                        placeholder="0"
                                        type="number"
                                        step="0.1"
                                        value={formData.quantity}
                                        onValueChange={(value) => setFormData({...formData, quantity: value})}
                                        startContent={<Scale className="w-4 h-4 text-gray-400" />}
                                        isRequired
                                    />

                                    <Select
                                        label="Unidad de Medida"
                                        placeholder="Selecciona unidad"
                                        selectedKeys={formData.unit ? [formData.unit] : []}
                                        onSelectionChange={(keys) => setFormData({...formData, unit: Array.from(keys)[0] || ""})}
                                        isRequired
                                    >
                                        {units.map((unit) => (
                                            <SelectItem key={unit.key}>{unit.label}</SelectItem>
                                        ))}
                                    </Select>

                                    <Select
                                        label="Razón de la Merma"
                                        placeholder="Selecciona razón"
                                        selectedKeys={formData.reason ? [formData.reason] : []}
                                        onSelectionChange={(keys) => setFormData({...formData, reason: Array.from(keys)[0] || ""})}
                                        isRequired
                                    >
                                        {disposalReasons.map((reason) => (
                                            <SelectItem key={reason.key}>
                                                <div className="flex items-center gap-2">
                                                    {reason.icon}
                                                    {reason.label}
                                                </div>
                                            </SelectItem>
                                        ))}
                                    </Select>

                                    <Input
                                        label="Costo por Unidad"
                                        placeholder="0.00"
                                        type="number"
                                        step="0.01"
                                        value={formData.unitCost}
                                        onValueChange={(value) => setFormData({...formData, unitCost: value})}
                                        startContent={<DollarSign className="w-4 h-4 text-gray-400" />}
                                        isRequired
                                    />

                                    <Input
                                        label="Persona Responsable"
                                        placeholder="Nombre del responsable"
                                        value={formData.responsiblePerson}
                                        onValueChange={(value) => setFormData({...formData, responsiblePerson: value})}
                                        startContent={<User className="w-4 h-4 text-gray-400" />}
                                        isRequired
                                    />

                                    <Input
                                        label="Ubicación"
                                        placeholder="Ej: Cocina Principal - Refrigerador 1"
                                        value={formData.location}
                                        onValueChange={(value) => setFormData({...formData, location: value})}
                                    />

                                    <Input
                                        label="Fecha de Disposición"
                                        type="date"
                                        value={formData.disposalDate}
                                        onValueChange={(value) => setFormData({...formData, disposalDate: value})}
                                        isRequired
                                    />

                                    <Select
                                        label="Estado"
                                        placeholder="Selecciona estado"
                                        selectedKeys={formData.status ? [formData.status] : []}
                                        onSelectionChange={(keys) => setFormData({...formData, status: Array.from(keys)[0] || ""})}
                                    >
                                        <SelectItem key="pending">Pendiente</SelectItem>
                                        <SelectItem key="confirmed">Confirmada</SelectItem>
                                    </Select>
                                </div>

                                <Textarea
                                    label="Descripción Detallada"
                                    placeholder="Describe las circunstancias de la pérdida del producto"
                                    value={formData.description}
                                    onValueChange={(value) => setFormData({...formData, description: value})}
                                    className="mt-4"
                                />

                                {formData.quantity && formData.unitCost && (
                                    <div className="mt-4 p-4 bg-red-50 rounded-lg">
                                        <p className="text-sm text-gray-600">Pérdida Total Calculada</p>
                                        <p className="text-2xl font-bold text-red-600">
                                            ${(parseFloat(formData.quantity || 0) * parseFloat(formData.unitCost || 0)).toLocaleString()}
                                        </p>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button variant="flat" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button 
                                    color="primary" 
                                    onPress={handleSave}
                                    isDisabled={!validateForm()}
                                >
                                    {selectedDisposal ? "Actualizar" : "Registrar"} Merma
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal Detalles - Principio 1: Visibilidad del estado del sistema */}
            <Modal 
                isOpen={isDetailOpen} 
                onOpenChange={onDetailOpenChange}
                size="xl"
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>
                                <div className="flex items-center gap-3">
                                    <div className="bg-red-100 rounded-lg p-2">
                                        <AlertTriangle className="w-6 h-6 text-red-600" />
                                    </div>
                                    <div>
                                        <h3>Detalles de Merma</h3>
                                        <p className="text-sm text-gray-500 font-normal">
                                            ID: {selectedDisposal?.id}
                                        </p>
                                    </div>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                {selectedDisposal && (
                                    <div className="space-y-6">
                                        <div>
                                            <h4 className="font-semibold mb-3">Información del Producto</h4>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-sm text-gray-600">Producto</p>
                                                    <p className="font-medium text-lg">{selectedDisposal.productName}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600">Categoría</p>
                                                    <p className="font-medium">{selectedDisposal.categoryDisplay}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600">Cantidad Perdida</p>
                                                    <p className="font-medium text-red-600 text-xl">
                                                        {selectedDisposal.quantity} {selectedDisposal.unit}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600">Costo Unitario</p>
                                                    <p className="font-medium">${selectedDisposal.unitCost}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <Divider />

                                        <div>
                                            <h4 className="font-semibold mb-3">Detalles de la Pérdida</h4>
                                            <div className="space-y-4">
                                                <div className="flex items-center gap-3">
                                                    {getReasonInfo(selectedDisposal.reason).icon}
                                                    <div>
                                                        <p className="text-sm text-gray-600">Razón</p>
                                                        <p className="font-medium">{selectedDisposal.reasonDisplay}</p>
                                                    </div>
                                                </div>
                                                
                                                {selectedDisposal.description && (
                                                    <div>
                                                        <p className="text-sm text-gray-600">Descripción</p>
                                                        <p className="text-gray-900 mt-1">{selectedDisposal.description}</p>
                                                    </div>
                                                )}

                                                {selectedDisposal.location && (
                                                    <div>
                                                        <p className="text-sm text-gray-600">Ubicación</p>
                                                        <p className="font-medium">{selectedDisposal.location}</p>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <Divider />

                                        <div>
                                            <h4 className="font-semibold mb-3">Impacto Financiero</h4>
                                            <div className="bg-red-50 rounded-lg p-4">
                                                <p className="text-sm text-gray-600 mb-1">Pérdida Total</p>
                                                <p className="text-3xl font-bold text-red-600">
                                                    -${selectedDisposal.totalLoss.toLocaleString()}
                                                </p>
                                                <div className="flex items-center gap-2 mt-2">
                                                    <Chip
                                                        size="sm"
                                                        color={getPriorityColor(selectedDisposal.priority)}
                                                        variant="flat"
                                                    >
                                                        Prioridad: {
                                                            selectedDisposal.priority === "high" ? "Alta" :
                                                            selectedDisposal.priority === "medium" ? "Media" : "Baja"
                                                        }
                                                    </Chip>
                                                </div>
                                            </div>
                                        </div>

                                        <Divider />

                                        <div>
                                            <h4 className="font-semibold mb-3">Información de Seguimiento</h4>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-sm text-gray-600">Responsable</p>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <User className="w-4 h-4 text-gray-500" />
                                                        <p className="font-medium">{selectedDisposal.responsiblePerson}</p>
                                                    </div>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600">Estado</p>
                                                    <div className="mt-1">
                                                        <Chip
                                                            color={getStatusColor(selectedDisposal.status)}
                                                            variant="flat"
                                                            startContent={
                                                                selectedDisposal.status === "confirmed" ? 
                                                                <CheckCircle className="w-3 h-3" /> : 
                                                                <Clock className="w-3 h-3" />
                                                            }
                                                        >
                                                            {selectedDisposal.statusDisplay}
                                                        </Chip>
                                                    </div>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600">Fecha de Disposición</p>
                                                    <p className="font-medium">
                                                        {new Date(selectedDisposal.disposalDate).toLocaleDateString()}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600">Reportado</p>
                                                    <p className="font-medium">
                                                        {new Date(selectedDisposal.reportedDate).toLocaleString()}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button variant="flat" onPress={onClose}>
                                    Cerrar
                                </Button>
                                <Button 
                                    color="primary" 
                                    onPress={() => {
                                        onClose();
                                        handleEdit(selectedDisposal);
                                    }}
                                >
                                    Editar Registro
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal Confirmar Eliminación - Principio 5: Prevención de errores */}
            <Modal isOpen={isDeleteOpen} onOpenChange={onDeleteOpenChange}>
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <h3>Confirmar Eliminación</h3>
                            </ModalHeader>
                            <ModalBody>
                                <div className="flex items-center gap-3">
                                    <div className="bg-red-100 rounded-full p-3">
                                        <AlertTriangle className="w-6 h-6 text-red-600" />
                                    </div>
                                    <div>
                                        <p className="font-medium">¿Estás seguro de que deseas eliminar este registro de merma?</p>
                                        <p className="text-sm text-gray-600 mt-1">
                                            Esta acción no se puede deshacer. Se eliminará permanentemente:
                                        </p>
                                        <p className="font-semibold text-gray-900 mt-2">
                                            {selectedDisposal?.productName} - ${selectedDisposal?.totalLoss}
                                        </p>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button variant="flat" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="danger" onPress={confirmDelete}>
                                    Eliminar Registro
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    )
}
