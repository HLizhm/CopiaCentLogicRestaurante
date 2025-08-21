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
    Switch,
    Textarea,
    Divider,
    Progress
} from "@heroui/react";
import { useState, useMemo } from "react";
import { 
    Search,
    Filter,
    Plus,
    Edit,
    Trash2,
    Eye,
    Package,
    AlertTriangle,
    CheckCircle,
    XCircle,
    Clock,
    TrendingUp,
    TrendingDown,
    RefreshCw,
    Download,
    Settings,
    Truck,
    Calendar,
    DollarSign,
    ShoppingCart,
    Warehouse,
    Scale,
    Thermometer
} from "lucide-react";

export default function Supplies(){
    // Principio 1: Visibilidad del estado del sistema - Estados para modales
    const { isOpen: isAddOpen, onOpen: onAddOpen, onOpenChange: onAddOpenChange } = useDisclosure();
    const { isOpen: isEditOpen, onOpen: onEditOpen, onOpenChange: onEditOpenChange } = useDisclosure();
    const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onOpenChange: onDeleteOpenChange } = useDisclosure();
    const { isOpen: isDetailOpen, onOpen: onDetailOpen, onOpenChange: onDetailOpenChange } = useDisclosure();
    
    const [selectedSupply, setSelectedSupply] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [stockLevelFilter, setStockLevelFilter] = useState("all");
    
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        category: "",
        unit: "",
        currentStock: "",
        minStock: "",
        maxStock: "",
        unitCost: "",
        supplier: "",
        expirationDate: "",
        storageTemp: "",
        isActive: true
    });

    // Mock data para insumos - Principio 1: Visibilidad del estado del sistema
    const [supplies, setSupplies] = useState([
        {
            id: "SUP-001",
            name: "Harina de Trigo",
            description: "Harina de trigo todo uso para preparación de masas y rebozados",
            category: "harinas-granos",
            categoryDisplay: "Harinas y Granos",
            unit: "kg",
            currentStock: 25.5,
            minStock: 10,
            maxStock: 50,
            unitCost: 18.50,
            totalValue: 471.75,
            supplier: "Molinos La Esperanza",
            expirationDate: "2025-12-15",
            lastPurchase: "2025-07-20",
            storageTemp: "ambiente",
            isActive: true,
            status: "normal",
            stockLevel: "adequate",
            daysUntilExpiration: 120
        },
        {
            id: "SUP-002",
            name: "Aceite de Oliva Extra Virgen",
            description: "Aceite de oliva extra virgen para cocinar y aderezos",
            category: "aceites-vinagres",
            categoryDisplay: "Aceites y Vinagres",
            unit: "litros",
            currentStock: 5.2,
            minStock: 8,
            maxStock: 20,
            unitCost: 85.00,
            totalValue: 442.00,
            supplier: "Aceites Mediterráneos",
            expirationDate: "2026-03-10",
            lastPurchase: "2025-08-10",
            storageTemp: "ambiente",
            isActive: true,
            status: "warning",
            stockLevel: "low",
            daysUntilExpiration: 205
        },
        {
            id: "SUP-003",
            name: "Pollo Entero Fresco",
            description: "Pollo entero fresco de granja para platos principales",
            category: "carnes-aves",
            categoryDisplay: "Carnes y Aves",
            unit: "kg",
            currentStock: 15.0,
            minStock: 5,
            maxStock: 30,
            unitCost: 45.00,
            totalValue: 675.00,
            supplier: "Avícola San José",
            expirationDate: "2025-08-20",
            lastPurchase: "2025-08-16",
            storageTemp: "refrigerado",
            isActive: true,
            status: "critical",
            stockLevel: "adequate",
            daysUntilExpiration: 3
        },
        {
            id: "SUP-004",
            name: "Queso Mozzarella",
            description: "Queso mozzarella fresco para pizzas y ensaladas",
            category: "lacteos",
            categoryDisplay: "Lácteos",
            unit: "kg",
            currentStock: 8.5,
            minStock: 3,
            maxStock: 15,
            unitCost: 125.00,
            totalValue: 1062.50,
            supplier: "Lácteos del Valle",
            expirationDate: "2025-08-25",
            lastPurchase: "2025-08-14",
            storageTemp: "refrigerado",
            isActive: true,
            status: "normal",
            stockLevel: "adequate",
            daysUntilExpiration: 8
        },
        {
            id: "SUP-005",
            name: "Tomates Roma",
            description: "Tomates roma frescos para salsas y guarniciones",
            category: "verduras-frutas",
            categoryDisplay: "Verduras y Frutas",
            unit: "kg",
            currentStock: 2.1,
            minStock: 5,
            maxStock: 25,
            unitCost: 22.00,
            totalValue: 46.20,
            supplier: "Huerto Fresco",
            expirationDate: "2025-08-22",
            lastPurchase: "2025-08-15",
            storageTemp: "refrigerado",
            isActive: true,
            status: "warning",
            stockLevel: "critical",
            daysUntilExpiration: 5
        },
        {
            id: "SUP-006",
            name: "Café en Grano Arábigo",
            description: "Café en grano 100% arábigo tostado medio",
            category: "bebidas-cafe",
            categoryDisplay: "Bebidas y Café",
            unit: "kg",
            currentStock: 12.0,
            minStock: 6,
            maxStock: 30,
            unitCost: 95.00,
            totalValue: 1140.00,
            supplier: "Tostadores Premium",
            expirationDate: "2025-11-30",
            lastPurchase: "2025-08-05",
            storageTemp: "ambiente",
            isActive: true,
            status: "normal",
            stockLevel: "adequate",
            daysUntilExpiration: 105
        },
        {
            id: "SUP-007",
            name: "Detergente Industrial",
            description: "Detergente industrial para limpieza de utensilios y superficies",
            category: "limpieza",
            categoryDisplay: "Productos de Limpieza",
            unit: "litros",
            currentStock: 0.5,
            minStock: 2,
            maxStock: 10,
            unitCost: 35.00,
            totalValue: 17.50,
            supplier: "Químicos Profesionales",
            expirationDate: "2026-06-15",
            lastPurchase: "2025-06-20",
            storageTemp: "ambiente",
            isActive: true,
            status: "critical",
            stockLevel: "critical",
            daysUntilExpiration: 302
        }
    ]);

    // Principio 2: Coincidencia entre el sistema y el mundo real - Categorías legibles
    const categories = [
        { key: "harinas-granos", label: "Harinas y Granos" },
        { key: "aceites-vinagres", label: "Aceites y Vinagres" },
        { key: "carnes-aves", label: "Carnes y Aves" },
        { key: "lacteos", label: "Lácteos" },
        { key: "verduras-frutas", label: "Verduras y Frutas" },
        { key: "bebidas-cafe", label: "Bebidas y Café" },
        { key: "condimentos-especias", label: "Condimentos y Especias" },
        { key: "limpieza", label: "Productos de Limpieza" },
        { key: "desechables", label: "Productos Desechables" }
    ];

    const units = [
        { key: "kg", label: "Kilogramos (kg)" },
        { key: "g", label: "Gramos (g)" },
        { key: "litros", label: "Litros (L)" },
        { key: "ml", label: "Mililitros (ml)" },
        { key: "piezas", label: "Piezas" },
        { key: "cajas", label: "Cajas" },
        { key: "paquetes", label: "Paquetes" }
    ];

    const storageTemps = [
        { key: "ambiente", label: "Temperatura Ambiente" },
        { key: "refrigerado", label: "Refrigerado (2-8°C)" },
        { key: "congelado", label: "Congelado (-18°C)" }
    ];

    // Principio 3: Control y libertad del usuario - Filtrado flexible
    const filteredSupplies = useMemo(() => {
        return supplies.filter(supply => {
            const matchesSearch = supply.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                supply.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                supply.supplier.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesCategory = categoryFilter === "all" || supply.category === categoryFilter;
            const matchesStatus = statusFilter === "all" || supply.status === statusFilter;
            const matchesStockLevel = stockLevelFilter === "all" || supply.stockLevel === stockLevelFilter;
            
            return matchesSearch && matchesCategory && matchesStatus && matchesStockLevel;
        });
    }, [supplies, searchTerm, categoryFilter, statusFilter, stockLevelFilter]);

    // Principio 4: Consistencia y estándares - Funciones consistentes
    const handleAdd = () => {
        onAddOpen();
        setFormData({
            name: "",
            description: "",
            category: "",
            unit: "",
            currentStock: "",
            minStock: "",
            maxStock: "",
            unitCost: "",
            supplier: "",
            expirationDate: "",
            storageTemp: "",
            isActive: true
        });
    };

    const handleEdit = (supply) => {
        setSelectedSupply(supply);
        setFormData({
            name: supply.name,
            description: supply.description,
            category: supply.category,
            unit: supply.unit,
            currentStock: supply.currentStock.toString(),
            minStock: supply.minStock.toString(),
            maxStock: supply.maxStock.toString(),
            unitCost: supply.unitCost.toString(),
            supplier: supply.supplier,
            expirationDate: supply.expirationDate,
            storageTemp: supply.storageTemp,
            isActive: supply.isActive
        });
        onEditOpen();
    };

    const handleDelete = (supply) => {
        setSelectedSupply(supply);
        onDeleteOpen();
    };

    const handleDetail = (supply) => {
        setSelectedSupply(supply);
        onDetailOpen();
    };

    // Principio 5: Prevención de errores - Validación de formulario
    const validateForm = () => {
        return formData.name.trim() !== "" &&
               formData.category !== "" &&
               formData.unit !== "" &&
               formData.currentStock !== "" &&
               formData.minStock !== "" &&
               formData.maxStock !== "" &&
               formData.unitCost !== "" &&
               formData.supplier.trim() !== "";
    };

    const handleSave = () => {
        if (!validateForm()) {
            alert("Por favor complete todos los campos requeridos");
            return;
        }

        const newSupply = {
            id: selectedSupply ? selectedSupply.id : `SUP-${String(supplies.length + 1).padStart(3, '0')}`,
            name: formData.name,
            description: formData.description,
            category: formData.category,
            categoryDisplay: categories.find(c => c.key === formData.category)?.label || formData.category,
            unit: formData.unit,
            currentStock: parseFloat(formData.currentStock),
            minStock: parseFloat(formData.minStock),
            maxStock: parseFloat(formData.maxStock),
            unitCost: parseFloat(formData.unitCost),
            totalValue: parseFloat(formData.currentStock) * parseFloat(formData.unitCost),
            supplier: formData.supplier,
            expirationDate: formData.expirationDate,
            lastPurchase: new Date().toISOString().split('T')[0],
            storageTemp: formData.storageTemp,
            isActive: formData.isActive,
            status: "normal",
            stockLevel: parseFloat(formData.currentStock) <= parseFloat(formData.minStock) ? "critical" : 
                       parseFloat(formData.currentStock) <= parseFloat(formData.minStock) * 1.5 ? "low" : "adequate",
            daysUntilExpiration: formData.expirationDate ? Math.ceil((new Date(formData.expirationDate) - new Date()) / (1000 * 60 * 60 * 24)) : 365
        };

        if (selectedSupply) {
            setSupplies(supplies.map(s => s.id === selectedSupply.id ? newSupply : s));
        } else {
            setSupplies([...supplies, newSupply]);
        }

        onAddOpenChange();
        onEditOpenChange();
    };

    const confirmDelete = () => {
        setSupplies(supplies.filter(s => s.id !== selectedSupply.id));
        onDeleteOpenChange();
    };

    // Principio 6: Reconocimiento en lugar de recuerdo - Iconos y colores intuitivos
    const getStatusColor = (status) => {
        switch(status) {
            case "normal": return "success";
            case "warning": return "warning";
            case "critical": return "danger";
            default: return "default";
        }
    };

    const getStockLevelColor = (stockLevel) => {
        switch(stockLevel) {
            case "adequate": return "success";
            case "low": return "warning";
            case "critical": return "danger";
            default: return "default";
        }
    };

    const getStorageIcon = (temp) => {
        switch(temp) {
            case "refrigerado": return <Thermometer className="w-4 h-4" />;
            case "congelado": return <Thermometer className="w-4 h-4 text-blue-500" />;
            default: return <Warehouse className="w-4 h-4" />;
        }
    };

    return(
        <div className="p-6 max-w-7xl mx-auto">
            {/* Principio 1: Visibilidad del estado del sistema - Header con información clara */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Gestión de Insumos</h1>
                    <p className="text-gray-600 mt-1">
                        Administra el inventario de insumos y materias primas del restaurante
                    </p>
                </div>
                <Button
                    color="primary"
                    startContent={<Plus className="w-4 h-4" />}
                    onPress={handleAdd}
                >
                    Agregar Insumo
                </Button>
            </div>

            {/* Estadísticas rápidas - Principio 1: Visibilidad del estado del sistema */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <Card>
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Total Insumos</p>
                                <p className="text-2xl font-bold text-gray-900">{supplies.length}</p>
                            </div>
                            <Package className="w-8 h-8 text-blue-500" />
                        </div>
                    </CardBody>
                </Card>

                <Card>
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Stock Crítico</p>
                                <p className="text-2xl font-bold text-red-500">
                                    {supplies.filter(s => s.stockLevel === "critical").length}
                                </p>
                            </div>
                            <AlertTriangle className="w-8 h-8 text-red-500" />
                        </div>
                    </CardBody>
                </Card>

                <Card>
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Por Vencer</p>
                                <p className="text-2xl font-bold text-orange-500">
                                    {supplies.filter(s => s.daysUntilExpiration <= 7).length}
                                </p>
                            </div>
                            <Clock className="w-8 h-8 text-orange-500" />
                        </div>
                    </CardBody>
                </Card>

                <Card>
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm text-gray-600">Valor Total</p>
                                <p className="text-2xl font-bold text-green-500">
                                    ${supplies.reduce((sum, s) => sum + s.totalValue, 0).toLocaleString()}
                                </p>
                            </div>
                            <DollarSign className="w-8 h-8 text-green-500" />
                        </div>
                    </CardBody>
                </Card>
            </div>

            {/* Filtros - Principio 3: Control y libertad del usuario */}
            <Card className="mb-6">
                <CardBody className="p-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                        <Input
                            placeholder="Buscar insumos..."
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
                            placeholder="Todos los estados"
                            selectedKeys={statusFilter !== "all" ? [statusFilter] : []}
                            onSelectionChange={(keys) => setStatusFilter(keys.size > 0 ? Array.from(keys)[0] : "all")}
                        >
                            <SelectItem key="all">Todos los estados</SelectItem>
                            <SelectItem key="normal">Normal</SelectItem>
                            <SelectItem key="warning">Advertencia</SelectItem>
                            <SelectItem key="critical">Crítico</SelectItem>
                        </Select>

                        <Select
                            placeholder="Nivel de stock"
                            selectedKeys={stockLevelFilter !== "all" ? [stockLevelFilter] : []}
                            onSelectionChange={(keys) => setStockLevelFilter(keys.size > 0 ? Array.from(keys)[0] : "all")}
                        >
                            <SelectItem key="all">Todos los niveles</SelectItem>
                            <SelectItem key="adequate">Adecuado</SelectItem>
                            <SelectItem key="low">Bajo</SelectItem>
                            <SelectItem key="critical">Crítico</SelectItem>
                        </Select>

                        <div className="flex gap-2">
                            <Tooltip content="Actualizar datos">
                                <Button isIconOnly variant="flat">
                                    <RefreshCw className="w-4 h-4" />
                                </Button>
                            </Tooltip>
                            <Tooltip content="Exportar lista">
                                <Button isIconOnly variant="flat">
                                    <Download className="w-4 h-4" />
                                </Button>
                            </Tooltip>
                        </div>
                    </div>
                </CardBody>
            </Card>

            {/* Tabla de insumos - Principio 8: Diseño estético y minimalista */}
            <Card>
                <CardHeader className="pb-3">
                    <div className="flex justify-between items-center w-full">
                        <div className="flex items-center gap-2">
                            <Package className="w-5 h-5" />
                            <span className="font-semibold">Lista de Insumos</span>
                            <Chip size="sm" variant="flat">
                                {filteredSupplies.length} insumos
                            </Chip>
                        </div>
                    </div>
                </CardHeader>
                <CardBody className="px-0">
                    <Table aria-label="Tabla de insumos">
                        <TableHeader>
                            <TableColumn>INSUMO</TableColumn>
                            <TableColumn>CATEGORÍA</TableColumn>
                            <TableColumn>STOCK ACTUAL</TableColumn>
                            <TableColumn>NIVEL</TableColumn>
                            <TableColumn>ESTADO</TableColumn>
                            <TableColumn>PROVEEDOR</TableColumn>
                            <TableColumn>VENCIMIENTO</TableColumn>
                            <TableColumn>VALOR</TableColumn>
                            <TableColumn>ACCIONES</TableColumn>
                        </TableHeader>
                        <TableBody items={filteredSupplies}>
                            {(supply) => (
                                <TableRow key={supply.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <div className="bg-gray-100 rounded-lg p-2">
                                                <Package className="w-5 h-5 text-gray-600" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-gray-900">{supply.name}</p>
                                                <p className="text-sm text-gray-500 truncate max-w-[200px]">
                                                    {supply.description}
                                                </p>
                                                <div className="flex items-center gap-1 mt-1">
                                                    {getStorageIcon(supply.storageTemp)}
                                                    <span className="text-xs text-gray-500">
                                                        {storageTemps.find(t => t.key === supply.storageTemp)?.label}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Chip variant="flat" size="sm">
                                            {supply.categoryDisplay}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="font-medium">
                                                {supply.currentStock} {supply.unit}
                                            </p>
                                            <Progress
                                                size="sm"
                                                value={(supply.currentStock / supply.maxStock) * 100}
                                                color={getStockLevelColor(supply.stockLevel)}
                                                className="max-w-[80px] mt-1"
                                            />
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            color={getStockLevelColor(supply.stockLevel)}
                                            variant="flat"
                                            size="sm"
                                        >
                                            {supply.stockLevel === "adequate" && "Adecuado"}
                                            {supply.stockLevel === "low" && "Bajo"}
                                            {supply.stockLevel === "critical" && "Crítico"}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <Chip
                                            color={getStatusColor(supply.status)}
                                            variant="flat"
                                            size="sm"
                                            startContent={
                                                supply.status === "normal" ? <CheckCircle className="w-3 h-3" /> :
                                                supply.status === "warning" ? <AlertTriangle className="w-3 h-3" /> :
                                                <XCircle className="w-3 h-3" />
                                            }
                                        >
                                            {supply.status === "normal" && "Normal"}
                                            {supply.status === "warning" && "Advertencia"}
                                            {supply.status === "critical" && "Crítico"}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Truck className="w-4 h-4 text-gray-500" />
                                            <span className="text-sm">{supply.supplier}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="text-sm font-medium">
                                                {new Date(supply.expirationDate).toLocaleDateString()}
                                            </p>
                                            <p className={`text-xs ${
                                                supply.daysUntilExpiration <= 3 ? "text-red-500" :
                                                supply.daysUntilExpiration <= 7 ? "text-orange-500" :
                                                "text-gray-500"
                                            }`}>
                                                {supply.daysUntilExpiration} días
                                            </p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="font-medium">${supply.totalValue.toLocaleString()}</p>
                                            <p className="text-xs text-gray-500">
                                                ${supply.unitCost}/{supply.unit}
                                            </p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1">
                                            <Tooltip content="Ver detalles">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="flat"
                                                    onPress={() => handleDetail(supply)}
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </Button>
                                            </Tooltip>
                                            <Tooltip content="Editar">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="flat"
                                                    onPress={() => handleEdit(supply)}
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
                                                    onPress={() => handleDelete(supply)}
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
                                <h3>{selectedSupply ? "Editar Insumo" : "Agregar Nuevo Insumo"}</h3>
                                <p className="text-sm text-gray-500 font-normal">
                                    {selectedSupply ? "Modifica la información del insumo" : "Completa los datos del nuevo insumo"}
                                </p>
                            </ModalHeader>
                            <ModalBody>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Input
                                        label="Nombre del Insumo"
                                        placeholder="Ej: Harina de Trigo"
                                        value={formData.name}
                                        onValueChange={(value) => setFormData({...formData, name: value})}
                                        isRequired
                                    />
                                    
                                    <Select
                                        label="Categoría"
                                        placeholder="Selecciona una categoría"
                                        selectedKeys={formData.category ? [formData.category] : []}
                                        onSelectionChange={(keys) => setFormData({...formData, category: Array.from(keys)[0] || ""})}
                                        isRequired
                                    >
                                        {categories.map((category) => (
                                            <SelectItem key={category.key}>{category.label}</SelectItem>
                                        ))}
                                    </Select>

                                    <Input
                                        label="Stock Actual"
                                        placeholder="0"
                                        type="number"
                                        step="0.1"
                                        value={formData.currentStock}
                                        onValueChange={(value) => setFormData({...formData, currentStock: value})}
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

                                    <Input
                                        label="Stock Mínimo"
                                        placeholder="0"
                                        type="number"
                                        step="0.1"
                                        value={formData.minStock}
                                        onValueChange={(value) => setFormData({...formData, minStock: value})}
                                        isRequired
                                    />

                                    <Input
                                        label="Stock Máximo"
                                        placeholder="0"
                                        type="number"
                                        step="0.1"
                                        value={formData.maxStock}
                                        onValueChange={(value) => setFormData({...formData, maxStock: value})}
                                        isRequired
                                    />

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
                                        label="Proveedor"
                                        placeholder="Nombre del proveedor"
                                        value={formData.supplier}
                                        onValueChange={(value) => setFormData({...formData, supplier: value})}
                                        startContent={<Truck className="w-4 h-4 text-gray-400" />}
                                        isRequired
                                    />

                                    <Input
                                        label="Fecha de Vencimiento"
                                        type="date"
                                        value={formData.expirationDate}
                                        onValueChange={(value) => setFormData({...formData, expirationDate: value})}
                                        startContent={<Calendar className="w-4 h-4 text-gray-400" />}
                                    />

                                    <Select
                                        label="Temperatura de Almacenamiento"
                                        placeholder="Selecciona temperatura"
                                        selectedKeys={formData.storageTemp ? [formData.storageTemp] : []}
                                        onSelectionChange={(keys) => setFormData({...formData, storageTemp: Array.from(keys)[0] || ""})}
                                    >
                                        {storageTemps.map((temp) => (
                                            <SelectItem key={temp.key}>{temp.label}</SelectItem>
                                        ))}
                                    </Select>
                                </div>

                                <Textarea
                                    label="Descripción"
                                    placeholder="Descripción detallada del insumo"
                                    value={formData.description}
                                    onValueChange={(value) => setFormData({...formData, description: value})}
                                    className="mt-4"
                                />

                                <div className="flex items-center gap-2 mt-4">
                                    <Switch
                                        isSelected={formData.isActive}
                                        onValueChange={(value) => setFormData({...formData, isActive: value})}
                                    />
                                    <span className="text-sm">Insumo activo</span>
                                </div>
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
                                    {selectedSupply ? "Actualizar" : "Agregar"} Insumo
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
                                    <div className="bg-blue-100 rounded-lg p-2">
                                        <Package className="w-6 h-6 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3>{selectedSupply?.name}</h3>
                                        <p className="text-sm text-gray-500 font-normal">
                                            ID: {selectedSupply?.id}
                                        </p>
                                    </div>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                {selectedSupply && (
                                    <div className="space-y-6">
                                        <div>
                                            <h4 className="font-semibold mb-3">Información General</h4>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-sm text-gray-600">Categoría</p>
                                                    <p className="font-medium">{selectedSupply.categoryDisplay}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600">Proveedor</p>
                                                    <p className="font-medium">{selectedSupply.supplier}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600">Unidad</p>
                                                    <p className="font-medium">{selectedSupply.unit}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600">Almacenamiento</p>
                                                    <div className="flex items-center gap-2">
                                                        {getStorageIcon(selectedSupply.storageTemp)}
                                                        <span className="font-medium">
                                                            {storageTemps.find(t => t.key === selectedSupply.storageTemp)?.label}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <Divider />

                                        <div>
                                            <h4 className="font-semibold mb-3">Inventario</h4>
                                            <div className="grid grid-cols-3 gap-4">
                                                <div>
                                                    <p className="text-sm text-gray-600">Stock Actual</p>
                                                    <p className="text-2xl font-bold text-blue-600">
                                                        {selectedSupply.currentStock} {selectedSupply.unit}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600">Mínimo</p>
                                                    <p className="text-lg font-semibold text-orange-600">
                                                        {selectedSupply.minStock} {selectedSupply.unit}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600">Máximo</p>
                                                    <p className="text-lg font-semibold text-green-600">
                                                        {selectedSupply.maxStock} {selectedSupply.unit}
                                                    </p>
                                                </div>
                                            </div>
                                            <Progress
                                                size="md"
                                                value={(selectedSupply.currentStock / selectedSupply.maxStock) * 100}
                                                color={getStockLevelColor(selectedSupply.stockLevel)}
                                                className="mt-3"
                                            />
                                        </div>

                                        <Divider />

                                        <div>
                                            <h4 className="font-semibold mb-3">Información Financiera</h4>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-sm text-gray-600">Costo por Unidad</p>
                                                    <p className="text-xl font-bold">${selectedSupply.unitCost}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600">Valor Total</p>
                                                    <p className="text-xl font-bold text-green-600">
                                                        ${selectedSupply.totalValue.toLocaleString()}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <Divider />

                                        <div>
                                            <h4 className="font-semibold mb-3">Fechas Importantes</h4>
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-sm text-gray-600">Última Compra</p>
                                                    <p className="font-medium">
                                                        {new Date(selectedSupply.lastPurchase).toLocaleDateString()}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-600">Fecha de Vencimiento</p>
                                                    <p className={`font-medium ${
                                                        selectedSupply.daysUntilExpiration <= 7 ? "text-red-600" : "text-gray-900"
                                                    }`}>
                                                        {new Date(selectedSupply.expirationDate).toLocaleDateString()}
                                                        <span className="text-sm ml-2">
                                                            ({selectedSupply.daysUntilExpiration} días restantes)
                                                        </span>
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        <Divider />

                                        <div>
                                            <h4 className="font-semibold mb-3">Estado Actual</h4>
                                            <div className="flex gap-2">
                                                <Chip
                                                    color={getStatusColor(selectedSupply.status)}
                                                    variant="flat"
                                                >
                                                    Estado: {selectedSupply.status === "normal" ? "Normal" : 
                                                             selectedSupply.status === "warning" ? "Advertencia" : "Crítico"}
                                                </Chip>
                                                <Chip
                                                    color={getStockLevelColor(selectedSupply.stockLevel)}
                                                    variant="flat"
                                                >
                                                    Nivel: {selectedSupply.stockLevel === "adequate" ? "Adecuado" : 
                                                            selectedSupply.stockLevel === "low" ? "Bajo" : "Crítico"}
                                                </Chip>
                                            </div>
                                        </div>

                                        {selectedSupply.description && (
                                            <>
                                                <Divider />
                                                <div>
                                                    <h4 className="font-semibold mb-3">Descripción</h4>
                                                    <p className="text-gray-700">{selectedSupply.description}</p>
                                                </div>
                                            </>
                                        )}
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
                                        handleEdit(selectedSupply);
                                    }}
                                >
                                    Editar Insumo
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
                                        <p className="font-medium">¿Estás seguro de que deseas eliminar este insumo?</p>
                                        <p className="text-sm text-gray-600 mt-1">
                                            Esta acción no se puede deshacer. Se eliminará permanentemente:
                                        </p>
                                        <p className="font-semibold text-gray-900 mt-2">
                                            {selectedSupply?.name}
                                        </p>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button variant="flat" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="danger" onPress={confirmDelete}>
                                    Eliminar Insumo
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    )
}