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
    Progress,
    DatePicker,
    DateRangePicker,
    Tabs,
    Tab
} from "@heroui/react";
import { useState, useMemo } from "react";
import { 
    Search,
    Filter,
    Plus,
    Edit,
    Trash2,
    Eye,
    TrendingUp,
    TrendingDown,
    DollarSign,
    Calendar,
    RefreshCw,
    Download,
    Settings,
    PieChart,
    BarChart3,
    ArrowUpCircle,
    ArrowDownCircle,
    Target,
    CreditCard,
    Banknote,
    Receipt,
    ShoppingCart,
    Users,
    Utensils,
    Car,
    Zap,
    Home,
    Phone,
    Wifi,
    Coffee,
    AlertTriangle,
    CheckCircle,
    Clock,
    FileText,
    Calculator,
    Percent,
    Activity
} from "lucide-react";

export default function IncomesExpenses(){
    const { isOpen: isAddOpen, onOpen: onAddOpen, onOpenChange: onAddOpenChange } = useDisclosure();
    const { isOpen: isEditOpen, onOpen: onEditOpen, onOpenChange: onEditOpenChange } = useDisclosure();
    const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onOpenChange: onDeleteOpenChange } = useDisclosure();
    const { isOpen: isDetailOpen, onOpen: onDetailOpen, onOpenChange: onDetailOpenChange } = useDisclosure();
    
    const [selectedTransaction, setSelectedTransaction] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [dateRange, setDateRange] = useState(null);
    const [activeTab, setActiveTab] = useState("all");
    
    const [formData, setFormData] = useState({
        type: "income",
        amount: "",
        category: "",
        description: "",
        date: "",
        status: "confirmed",
        paymentMethod: "",
        reference: "",
        notes: ""
    });

    // Mock data para transacciones - Principio 1: Visibilidad del estado del sistema
    const [transactions, setTransactions] = useState([
        {
            id: "TRX-001",
            type: "income",
            typeDisplay: "Ingreso",
            amount: 15450.00,
            category: "ventas",
            categoryDisplay: "Ventas de Comida",
            description: "Ventas del día - Mesa 1 a 15",
            date: "2024-08-17",
            time: "22:30",
            status: "confirmed",
            statusDisplay: "Confirmado",
            paymentMethod: "mixed",
            paymentMethodDisplay: "Mixto",
            reference: "VENT-170824-001",
            waiter: "Carlos Mendez",
            details: {
                cash: 5650.00,
                card: 9800.00,
                tips: 450.00
            },
            notes: "Día ocupado, excelentes ventas",
            createdBy: "Sistema POS",
            createdAt: "17/08/2024 22:30",
            updatedAt: "17/08/2024 22:30"
        },
        {
            id: "TRX-002",
            type: "expense",
            typeDisplay: "Egreso",
            amount: 2500.00,
            category: "ingredientes",
            categoryDisplay: "Compra de Ingredientes",
            description: "Compra de verduras frescas y carnes",
            date: "2024-08-17",
            time: "10:15",
            status: "confirmed",
            statusDisplay: "Confirmado",
            paymentMethod: "transfer",
            paymentMethodDisplay: "Transferencia",
            reference: "PROV-001-170824",
            supplier: "Distribuidora Los Alimentos S.A.",
            details: {
                vegetables: 1200.00,
                meat: 1300.00
            },
            notes: "Ingredientes para la semana",
            createdBy: "Ana García",
            createdAt: "17/08/2024 10:15",
            updatedAt: "17/08/2024 10:15"
        },
        {
            id: "TRX-003",
            type: "income",
            typeDisplay: "Ingreso",
            amount: 8750.50,
            category: "ventas",
            categoryDisplay: "Ventas de Comida",
            description: "Ventas turno tarde",
            date: "2024-08-16",
            time: "20:45",
            status: "confirmed",
            statusDisplay: "Confirmado",
            paymentMethod: "card",
            paymentMethodDisplay: "Tarjeta",
            reference: "VENT-160824-002",
            waiter: "Sofia Ramírez",
            details: {
                card: 8750.50,
                tips: 350.00
            },
            notes: "Evento privado mesa VIP",
            createdBy: "Sistema POS",
            createdAt: "16/08/2024 20:45",
            updatedAt: "16/08/2024 20:45"
        },
        {
            id: "TRX-004",
            type: "expense",
            typeDisplay: "Egreso",
            amount: 1800.00,
            category: "servicios",
            categoryDisplay: "Servicios Básicos",
            description: "Pago de electricidad mensual",
            date: "2024-08-16",
            time: "14:30",
            status: "confirmed",
            statusDisplay: "Confirmado",
            paymentMethod: "transfer",
            paymentMethodDisplay: "Transferencia",
            reference: "CFE-AGO-2024",
            supplier: "Comisión Federal de Electricidad",
            details: {
                consumption: 1650.00,
                taxes: 150.00
            },
            notes: "Consumo: 850 kWh",
            createdBy: "Roberto Silva",
            createdAt: "16/08/2024 14:30",
            updatedAt: "16/08/2024 14:30"
        },
        {
            id: "TRX-005",
            type: "expense",
            typeDisplay: "Egreso",
            amount: 12000.00,
            category: "salarios",
            categoryDisplay: "Salarios y Beneficios",
            description: "Pago quincenal de nómina",
            date: "2024-08-15",
            time: "16:00",
            status: "confirmed",
            statusDisplay: "Confirmado",
            paymentMethod: "transfer",
            paymentMethodDisplay: "Transferencia",
            reference: "NOM-Q2-AGO-2024",
            details: {
                salaries: 10000.00,
                benefits: 1500.00,
                taxes: 500.00
            },
            notes: "Quincena 2 de Agosto - 8 empleados",
            createdBy: "Carmen Vega",
            createdAt: "15/08/2024 16:00",
            updatedAt: "15/08/2024 16:00"
        },
        {
            id: "TRX-006",
            type: "income",
            typeDisplay: "Ingreso",
            amount: 3200.00,
            category: "eventos",
            categoryDisplay: "Eventos Especiales",
            description: "Servicio de catering empresarial",
            date: "2024-08-15",
            time: "13:30",
            status: "pending",
            statusDisplay: "Pendiente",
            paymentMethod: "pending",
            paymentMethodDisplay: "Por definir",
            reference: "CATER-150824-001",
            client: "Empresa ABC S.A.",
            details: {
                service: 2800.00,
                additional: 400.00
            },
            notes: "Pendiente de confirmación de pago",
            createdBy: "Diana Morales",
            createdAt: "15/08/2024 13:30",
            updatedAt: "15/08/2024 13:30"
        },
        {
            id: "TRX-007",
            type: "expense",
            typeDisplay: "Egreso",
            amount: 750.00,
            category: "mantenimiento",
            categoryDisplay: "Mantenimiento y Reparaciones",
            description: "Reparación de equipo de cocina",
            date: "2024-08-14",
            time: "11:20",
            status: "confirmed",
            statusDisplay: "Confirmado",
            paymentMethod: "cash",
            paymentMethodDisplay: "Efectivo",
            reference: "REP-COCINA-001",
            supplier: "Técnicos Especializados",
            details: {
                labor: 500.00,
                parts: 250.00
            },
            notes: "Reparación de horno principal",
            createdBy: "Luis Torres",
            createdAt: "14/08/2024 11:20",
            updatedAt: "14/08/2024 11:20"
        },
        {
            id: "TRX-008",
            type: "income",
            typeDisplay: "Ingreso",
            amount: 6890.25,
            category: "ventas",
            categoryDisplay: "Ventas de Comida",
            description: "Ventas fin de semana",
            date: "2024-08-14",
            time: "23:15",
            status: "confirmed",
            statusDisplay: "Confirmado",
            paymentMethod: "mixed",
            paymentMethodDisplay: "Mixto",
            reference: "VENT-140824-003",
            waiter: "Ana López",
            details: {
                cash: 2340.25,
                card: 4550.00,
                tips: 290.00
            },
            notes: "Noche animada con música en vivo",
            createdBy: "Sistema POS",
            createdAt: "14/08/2024 23:15",
            updatedAt: "14/08/2024 23:15"
        },
        {
            id: "TRX-009",
            type: "expense",
            typeDisplay: "Egreso",
            amount: 450.00,
            category: "marketing",
            categoryDisplay: "Marketing y Publicidad",
            description: "Campaña en redes sociales",
            date: "2024-08-13",
            time: "09:45",
            status: "confirmed",
            statusDisplay: "Confirmado",
            paymentMethod: "card",
            paymentMethodDisplay: "Tarjeta",
            reference: "ADS-FB-AGO-2024",
            supplier: "Meta Ads",
            details: {
                facebook: 300.00,
                instagram: 150.00
            },
            notes: "Campaña promocional menú de temporada",
            createdBy: "Marketing Team",
            createdAt: "13/08/2024 09:45",
            updatedAt: "13/08/2024 09:45"
        },
        {
            id: "TRX-010",
            type: "income",
            typeDisplay: "Ingreso",
            amount: 1250.00,
            category: "otros",
            categoryDisplay: "Otros Ingresos",
            description: "Venta de equipo usado",
            date: "2024-08-12",
            time: "15:30",
            status: "confirmed",
            statusDisplay: "Confirmado",
            paymentMethod: "cash",
            paymentMethodDisplay: "Efectivo",
            reference: "VENTA-EQUIPO-001",
            details: {
                equipment: 1250.00
            },
            notes: "Venta de mobiliario antiguo",
            createdBy: "Roberto Silva",
            createdAt: "12/08/2024 15:30",
            updatedAt: "12/08/2024 15:30"
        }
    ]);

    // Estadísticas generales - Principio 1: Visibilidad del estado del sistema
    const statistics = useMemo(() => {
        const totalIncome = transactions
            .filter(t => t.type === 'income' && t.status === 'confirmed')
            .reduce((sum, t) => sum + t.amount, 0);
            
        const totalExpenses = transactions
            .filter(t => t.type === 'expense' && t.status === 'confirmed')
            .reduce((sum, t) => sum + t.amount, 0);
            
        const pendingIncome = transactions
            .filter(t => t.type === 'income' && t.status === 'pending')
            .reduce((sum, t) => sum + t.amount, 0);
            
        const pendingExpenses = transactions
            .filter(t => t.type === 'expense' && t.status === 'pending')
            .reduce((sum, t) => sum + t.amount, 0);

        const netProfit = totalIncome - totalExpenses;
        const profitMargin = totalIncome > 0 ? ((netProfit / totalIncome) * 100) : 0;
        
        const incomeTransactions = transactions.filter(t => t.type === 'income').length;
        const expenseTransactions = transactions.filter(t => t.type === 'expense').length;

        return {
            totalIncome,
            totalExpenses,
            netProfit,
            profitMargin: profitMargin.toFixed(1),
            pendingIncome,
            pendingExpenses,
            incomeTransactions,
            expenseTransactions,
            totalTransactions: transactions.length
        };
    }, [transactions]);

    // Categorías para ingresos y egresos
    const incomeCategories = [
        { key: "ventas", label: "Ventas de Comida", icon: <Utensils size={16} /> },
        { key: "bebidas", label: "Ventas de Bebidas", icon: <Coffee size={16} /> },
        { key: "eventos", label: "Eventos Especiales", icon: <Users size={16} /> },
        { key: "delivery", label: "Servicio a Domicilio", icon: <Car size={16} /> },
        { key: "otros", label: "Otros Ingresos", icon: <DollarSign size={16} /> }
    ];

    const expenseCategories = [
        { key: "ingredientes", label: "Compra de Ingredientes", icon: <ShoppingCart size={16} /> },
        { key: "salarios", label: "Salarios y Beneficios", icon: <Users size={16} /> },
        { key: "servicios", label: "Servicios Básicos", icon: <Zap size={16} /> },
        { key: "alquiler", label: "Alquiler y Rentas", icon: <Home size={16} /> },
        { key: "mantenimiento", label: "Mantenimiento y Reparaciones", icon: <Settings size={16} /> },
        { key: "marketing", label: "Marketing y Publicidad", icon: <Target size={16} /> },
        { key: "otros", label: "Otros Gastos", icon: <Receipt size={16} /> }
    ];

    // Filtros aplicados - Principio 3: Control del usuario y libertad
    const filteredTransactions = useMemo(() => {
        return transactions.filter(transaction => {
            const matchesSearch = searchTerm === "" || 
                transaction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                transaction.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
                transaction.categoryDisplay.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesCategory = categoryFilter === "all" || transaction.category === categoryFilter;
            const matchesStatus = statusFilter === "all" || transaction.status === statusFilter;
            
            // Filtro por tab activo
            const matchesTab = activeTab === "all" || transaction.type === activeTab;
            
            // Filtro por rango de fecha
            const matchesDateRange = !dateRange || (
                dateRange.start && dateRange.end &&
                new Date(transaction.date) >= new Date(dateRange.start.toString()) &&
                new Date(transaction.date) <= new Date(dateRange.end.toString())
            );
            
            return matchesSearch && matchesCategory && matchesStatus && matchesTab && matchesDateRange;
        });
    }, [transactions, searchTerm, categoryFilter, statusFilter, activeTab, dateRange]);

    // Principio 2: Relación entre el sistema y el mundo real
    const getTypeIcon = (type) => type === 'income' ? <ArrowUpCircle size={16} /> : <ArrowDownCircle size={16} />;
    const getTypeColor = (type) => type === 'income' ? "success" : "danger";

    const getStatusIcon = (status) => ({
        "confirmed": <CheckCircle size={16} />,
        "pending": <Clock size={16} />,
        "cancelled": <AlertTriangle size={16} />
    })[status] || <FileText size={16} />;

    const getStatusColor = (status) => ({
        "confirmed": "success",
        "pending": "warning", 
        "cancelled": "danger"
    })[status] || "default";

    const getCategoryIcon = (category, type) => {
        if (type === 'income') {
            return incomeCategories.find(cat => cat.key === category)?.icon || <DollarSign size={16} />;
        } else {
            return expenseCategories.find(cat => cat.key === category)?.icon || <Receipt size={16} />;
        }
    };

    // Manejo de formularios - Principio 5: Prevención de errores
    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const resetForm = () => {
        setFormData({
            type: "income",
            amount: "",
            category: "",
            description: "",
            date: "",
            status: "confirmed",
            paymentMethod: "",
            reference: "",
            notes: ""
        });
    };

    // CRUD Operations
    const handleAdd = () => {
        const newTransaction = {
            id: `TRX-${String(transactions.length + 1).padStart(3, '0')}`,
            type: formData.type,
            typeDisplay: formData.type === 'income' ? 'Ingreso' : 'Egreso',
            amount: parseFloat(formData.amount),
            category: formData.category,
            categoryDisplay: getCategoryDisplayName(formData.category, formData.type),
            description: formData.description,
            date: formData.date,
            time: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }),
            status: formData.status,
            statusDisplay: getStatusDisplayName(formData.status),
            paymentMethod: formData.paymentMethod,
            paymentMethodDisplay: getPaymentMethodDisplayName(formData.paymentMethod),
            reference: formData.reference || `AUTO-${Date.now()}`,
            details: {
                amount: parseFloat(formData.amount)
            },
            notes: formData.notes,
            createdBy: "Usuario Actual",
            createdAt: new Date().toLocaleString('es-MX'),
            updatedAt: new Date().toLocaleString('es-MX')
        };
        
        setTransactions(prev => [newTransaction, ...prev]);
        resetForm();
        onAddOpenChange(false);
    };

    const handleEdit = () => {
        setTransactions(prev => prev.map(transaction => 
            transaction.id === selectedTransaction.id 
                ? {
                    ...transaction,
                    type: formData.type,
                    typeDisplay: formData.type === 'income' ? 'Ingreso' : 'Egreso',
                    amount: parseFloat(formData.amount),
                    category: formData.category,
                    categoryDisplay: getCategoryDisplayName(formData.category, formData.type),
                    description: formData.description,
                    date: formData.date,
                    status: formData.status,
                    statusDisplay: getStatusDisplayName(formData.status),
                    paymentMethod: formData.paymentMethod,
                    paymentMethodDisplay: getPaymentMethodDisplayName(formData.paymentMethod),
                    reference: formData.reference,
                    notes: formData.notes,
                    updatedAt: new Date().toLocaleString('es-MX')
                }
                : transaction
        ));
        resetForm();
        setSelectedTransaction(null);
        onEditOpenChange(false);
    };

    const handleDelete = () => {
        setTransactions(prev => prev.filter(transaction => transaction.id !== selectedTransaction.id));
        setSelectedTransaction(null);
        onDeleteOpenChange(false);
    };

    // Funciones auxiliares
    const getCategoryDisplayName = (category, type) => {
        const categories = type === 'income' ? incomeCategories : expenseCategories;
        return categories.find(cat => cat.key === category)?.label || category;
    };

    const getStatusDisplayName = (status) => ({
        "confirmed": "Confirmado",
        "pending": "Pendiente",
        "cancelled": "Cancelado"
    })[status] || status;

    const getPaymentMethodDisplayName = (method) => ({
        "cash": "Efectivo",
        "card": "Tarjeta",
        "transfer": "Transferencia",
        "mixed": "Mixto",
        "pending": "Por definir"
    })[method] || method;

    // Handlers para abrir modales
    const handleAddClick = () => {
        resetForm();
        onAddOpen();
    };

    const handleEditClick = (transaction) => {
        setSelectedTransaction(transaction);
        setFormData({
            type: transaction.type,
            amount: transaction.amount.toString(),
            category: transaction.category,
            description: transaction.description,
            date: transaction.date,
            status: transaction.status,
            paymentMethod: transaction.paymentMethod,
            reference: transaction.reference,
            notes: transaction.notes
        });
        onEditOpen();
    };

    const handleDeleteClick = (transaction) => {
        setSelectedTransaction(transaction);
        onDeleteOpen();
    };

    const handleDetailClick = (transaction) => {
        setSelectedTransaction(transaction);
        onDetailOpen();
    };

    // Función para formatear moneda
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN'
        }).format(amount);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('es-MX');
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header con información contextual - Principio 1: Visibilidad del estado */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Ingresos y Egresos</h1>
                    <p className="text-small text-default-500 mt-1">
                        Control financiero completo del restaurante
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button 
                        color="primary" 
                        startContent={<Plus size={16} />}
                        onPress={handleAddClick}
                    >
                        Nueva Transacción
                    </Button>
                    <Button 
                        color="success" 
                        variant="bordered"
                        startContent={<Download size={16} />}
                        size="sm"
                    >
                        Exportar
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

            {/* Dashboard financiero - Principio 1: Visibilidad del estado del sistema */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <Card className="border-l-4 border-l-success">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Total Ingresos</p>
                                <p className="text-2xl font-bold text-success">{formatCurrency(statistics.totalIncome)}</p>
                                <p className="text-small text-default-400">{statistics.incomeTransactions} transacciones</p>
                            </div>
                            <div className="p-2 bg-success/10 rounded-lg">
                                <ArrowUpCircle className="text-success" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-danger">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Total Egresos</p>
                                <p className="text-2xl font-bold text-danger">{formatCurrency(statistics.totalExpenses)}</p>
                                <p className="text-small text-default-400">{statistics.expenseTransactions} transacciones</p>
                            </div>
                            <div className="p-2 bg-danger/10 rounded-lg">
                                <ArrowDownCircle className="text-danger" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-primary">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Utilidad Neta</p>
                                <p className={`text-2xl font-bold ${statistics.netProfit >= 0 ? 'text-success' : 'text-danger'}`}>
                                    {formatCurrency(statistics.netProfit)}
                                </p>
                                <p className="text-small text-default-400">Margen: {statistics.profitMargin}%</p>
                            </div>
                            <div className={`p-2 rounded-lg ${statistics.netProfit >= 0 ? 'bg-success/10' : 'bg-danger/10'}`}>
                                <TrendingUp className={statistics.netProfit >= 0 ? 'text-success' : 'text-danger'} size={24} />
                            </div>
                        </div>
                        <Progress 
                            value={parseFloat(statistics.profitMargin)} 
                            color={statistics.netProfit >= 0 ? "success" : "danger"}
                            className="mt-2"
                            size="sm"
                        />
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-warning">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Pendientes</p>
                                <p className="text-lg font-bold text-success">+{formatCurrency(statistics.pendingIncome)}</p>
                                <p className="text-lg font-bold text-danger">-{formatCurrency(statistics.pendingExpenses)}</p>
                            </div>
                            <div className="p-2 bg-warning/10 rounded-lg">
                                <Clock className="text-warning" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>
            </div>

            {/* Tabs para filtrar por tipo - Principio 3: Control del usuario y libertad */}
            <div className="mb-4">
                <Tabs 
                    selectedKey={activeTab} 
                    onSelectionChange={setActiveTab}
                    color="primary"
                    variant="underlined"
                >
                    <Tab key="all" title={
                        <div className="flex items-center gap-2">
                            <Activity size={16} />
                            <span>Todos</span>
                            <Chip size="sm" variant="flat">{transactions.length}</Chip>
                        </div>
                    } />
                    <Tab key="income" title={
                        <div className="flex items-center gap-2">
                            <ArrowUpCircle size={16} />
                            <span>Ingresos</span>
                            <Chip size="sm" variant="flat" color="success">{statistics.incomeTransactions}</Chip>
                        </div>
                    } />
                    <Tab key="expense" title={
                        <div className="flex items-center gap-2">
                            <ArrowDownCircle size={16} />
                            <span>Egresos</span>
                            <Chip size="sm" variant="flat" color="danger">{statistics.expenseTransactions}</Chip>
                        </div>
                    } />
                </Tabs>
            </div>

            {/* Controles de filtrado */}
            <Card className="mb-6">
                <CardBody className="p-4">
                    <div className="flex flex-col lg:flex-row gap-4">
                        <Input
                            placeholder="Buscar por descripción, referencia o categoría..."
                            startContent={<Search size={16} />}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="lg:max-w-sm"
                            clearable
                        />

                        <DateRangePicker
                            label="Filtrar por fecha"
                            className="lg:max-w-sm"
                            value={dateRange}
                            onChange={setDateRange}
                            startContent={<Calendar size={16} />}
                            clearable
                        />
                        
                        <Select
                            placeholder="Filtrar por categoría"
                            selectedKeys={[categoryFilter]}
                            onSelectionChange={(keys) => setCategoryFilter(Array.from(keys)[0])}
                            className="lg:max-w-xs"
                        >
                            <SelectItem key="all">Todas las categorías</SelectItem>
                            {[...incomeCategories, ...expenseCategories].map(cat => (
                                <SelectItem key={cat.key} startContent={cat.icon}>
                                    {cat.label}
                                </SelectItem>
                            ))}
                        </Select>

                        <Select
                            placeholder="Filtrar por estado"
                            selectedKeys={[statusFilter]}
                            onSelectionChange={(keys) => setStatusFilter(Array.from(keys)[0])}
                            className="lg:max-w-xs"
                        >
                            <SelectItem key="all">Todos los estados</SelectItem>
                            <SelectItem key="confirmed" startContent={<CheckCircle size={16} />}>Confirmados</SelectItem>
                            <SelectItem key="pending" startContent={<Clock size={16} />}>Pendientes</SelectItem>
                            <SelectItem key="cancelled" startContent={<AlertTriangle size={16} />}>Cancelados</SelectItem>
                        </Select>

                        <div className="flex items-center gap-2 ml-auto">
                            <Chip color="default" variant="flat">
                                {filteredTransactions.length} registros
                            </Chip>
                        </div>
                    </div>
                </CardBody>
            </Card>

            {/* Tabla principal */}
            <Card>
                <CardBody className="p-0">
                    <Table 
                        aria-label="Tabla de ingresos y egresos"
                        classNames={{
                            wrapper: "min-h-[400px]",
                        }}
                    >
                        <TableHeader>
                            <TableColumn>TRANSACCIÓN</TableColumn>
                            <TableColumn>TIPO</TableColumn>
                            <TableColumn>CATEGORÍA</TableColumn>
                            <TableColumn>FECHA</TableColumn>
                            <TableColumn>MONTO</TableColumn>
                            <TableColumn>ESTADO</TableColumn>
                            <TableColumn>MÉTODO PAGO</TableColumn>
                            <TableColumn>ACCIONES</TableColumn>
                        </TableHeader>
                        <TableBody items={filteredTransactions}>
                            {(transaction) => (
                                <TableRow key={transaction.id}>
                                    <TableCell>
                                        <div>
                                            <p className="font-medium">{transaction.description}</p>
                                            <p className="text-small text-default-500">{transaction.reference}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Chip 
                                            color={getTypeColor(transaction.type)} 
                                            variant="flat"
                                            startContent={getTypeIcon(transaction.type)}
                                            size="sm"
                                        >
                                            {transaction.typeDisplay}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            {getCategoryIcon(transaction.category, transaction.type)}
                                            <span className="text-small">{transaction.categoryDisplay}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="text-small font-medium">{formatDate(transaction.date)}</p>
                                            <p className="text-tiny text-default-400">{transaction.time}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <p className={`font-bold text-lg ${transaction.type === 'income' ? 'text-success' : 'text-danger'}`}>
                                            {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                                        </p>
                                    </TableCell>
                                    <TableCell>
                                        <Chip 
                                            color={getStatusColor(transaction.status)} 
                                            variant="flat"
                                            startContent={getStatusIcon(transaction.status)}
                                            size="sm"
                                        >
                                            {transaction.statusDisplay}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <p className="text-small font-medium">{transaction.paymentMethodDisplay}</p>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1">
                                            <Tooltip content="Ver detalle">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    onPress={() => handleDetailClick(transaction)}
                                                >
                                                    <Eye size={16} />
                                                </Button>
                                            </Tooltip>
                                            <Tooltip content="Editar">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    onPress={() => handleEditClick(transaction)}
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
                                                    onPress={() => handleDeleteClick(transaction)}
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

            {/* Modal para agregar transacción */}
            <Modal isOpen={isAddOpen} onOpenChange={onAddOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <Plus size={20} />
                                    <span>Nueva Transacción</span>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Select
                                            label="Tipo de transacción"
                                            selectedKeys={[formData.type]}
                                            onSelectionChange={(keys) => handleInputChange('type', Array.from(keys)[0])}
                                            variant="bordered"
                                            isRequired
                                        >
                                            <SelectItem key="income" startContent={<ArrowUpCircle size={16} />}>Ingreso</SelectItem>
                                            <SelectItem key="expense" startContent={<ArrowDownCircle size={16} />}>Egreso</SelectItem>
                                        </Select>

                                        <Input
                                            label="Monto"
                                            placeholder="0.00"
                                            value={formData.amount}
                                            onChange={(e) => handleInputChange('amount', e.target.value)}
                                            variant="bordered"
                                            type="number"
                                            step="0.01"
                                            startContent={<DollarSign size={16} />}
                                            isRequired
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Select
                                            label="Categoría"
                                            placeholder="Seleccione categoría"
                                            selectedKeys={formData.category ? [formData.category] : []}
                                            onSelectionChange={(keys) => handleInputChange('category', Array.from(keys)[0])}
                                            variant="bordered"
                                            isRequired
                                        >
                                            {(formData.type === 'income' ? incomeCategories : expenseCategories).map(cat => (
                                                <SelectItem key={cat.key} startContent={cat.icon}>
                                                    {cat.label}
                                                </SelectItem>
                                            ))}
                                        </Select>

                                        <Input
                                            label="Fecha"
                                            type="date"
                                            value={formData.date}
                                            onChange={(e) => handleInputChange('date', e.target.value)}
                                            variant="bordered"
                                            isRequired
                                        />
                                    </div>

                                    <Input
                                        label="Descripción"
                                        placeholder="Describe la transacción..."
                                        value={formData.description}
                                        onChange={(e) => handleInputChange('description', e.target.value)}
                                        variant="bordered"
                                        isRequired
                                    />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Select
                                            label="Método de pago"
                                            placeholder="Seleccione método"
                                            selectedKeys={formData.paymentMethod ? [formData.paymentMethod] : []}
                                            onSelectionChange={(keys) => handleInputChange('paymentMethod', Array.from(keys)[0])}
                                            variant="bordered"
                                        >
                                            <SelectItem key="cash" startContent={<Banknote size={16} />}>Efectivo</SelectItem>
                                            <SelectItem key="card" startContent={<CreditCard size={16} />}>Tarjeta</SelectItem>
                                            <SelectItem key="transfer" startContent={<DollarSign size={16} />}>Transferencia</SelectItem>
                                            <SelectItem key="mixed">Mixto</SelectItem>
                                        </Select>

                                        <Select
                                            label="Estado"
                                            selectedKeys={[formData.status]}
                                            onSelectionChange={(keys) => handleInputChange('status', Array.from(keys)[0])}
                                            variant="bordered"
                                        >
                                            <SelectItem key="confirmed" startContent={<CheckCircle size={16} />}>Confirmado</SelectItem>
                                            <SelectItem key="pending" startContent={<Clock size={16} />}>Pendiente</SelectItem>
                                        </Select>
                                    </div>

                                    <Input
                                        label="Referencia"
                                        placeholder="Número de referencia o folio"
                                        value={formData.reference}
                                        onChange={(e) => handleInputChange('reference', e.target.value)}
                                        variant="bordered"
                                    />

                                    <Textarea
                                        label="Notas adicionales"
                                        placeholder="Información adicional..."
                                        value={formData.notes}
                                        onChange={(e) => handleInputChange('notes', e.target.value)}
                                        variant="bordered"
                                    />
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="primary" onPress={handleAdd}>
                                    Crear Transacción
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal para editar transacción */}
            <Modal isOpen={isEditOpen} onOpenChange={onEditOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <Edit size={20} />
                                    <span>Editar Transacción</span>
                                </div>
                                <p className="text-small text-default-500">
                                    {selectedTransaction?.reference}
                                </p>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Select
                                            label="Tipo de transacción"
                                            selectedKeys={[formData.type]}
                                            onSelectionChange={(keys) => handleInputChange('type', Array.from(keys)[0])}
                                            variant="bordered"
                                            isRequired
                                        >
                                            <SelectItem key="income" startContent={<ArrowUpCircle size={16} />}>Ingreso</SelectItem>
                                            <SelectItem key="expense" startContent={<ArrowDownCircle size={16} />}>Egreso</SelectItem>
                                        </Select>

                                        <Input
                                            label="Monto"
                                            placeholder="0.00"
                                            value={formData.amount}
                                            onChange={(e) => handleInputChange('amount', e.target.value)}
                                            variant="bordered"
                                            type="number"
                                            step="0.01"
                                            startContent={<DollarSign size={16} />}
                                            isRequired
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Select
                                            label="Categoría"
                                            placeholder="Seleccione categoría"
                                            selectedKeys={formData.category ? [formData.category] : []}
                                            onSelectionChange={(keys) => handleInputChange('category', Array.from(keys)[0])}
                                            variant="bordered"
                                            isRequired
                                        >
                                            {(formData.type === 'income' ? incomeCategories : expenseCategories).map(cat => (
                                                <SelectItem key={cat.key} startContent={cat.icon}>
                                                    {cat.label}
                                                </SelectItem>
                                            ))}
                                        </Select>

                                        <Input
                                            label="Fecha"
                                            type="date"
                                            value={formData.date}
                                            onChange={(e) => handleInputChange('date', e.target.value)}
                                            variant="bordered"
                                            isRequired
                                        />
                                    </div>

                                    <Input
                                        label="Descripción"
                                        placeholder="Describe la transacción..."
                                        value={formData.description}
                                        onChange={(e) => handleInputChange('description', e.target.value)}
                                        variant="bordered"
                                        isRequired
                                    />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Select
                                            label="Método de pago"
                                            placeholder="Seleccione método"
                                            selectedKeys={formData.paymentMethod ? [formData.paymentMethod] : []}
                                            onSelectionChange={(keys) => handleInputChange('paymentMethod', Array.from(keys)[0])}
                                            variant="bordered"
                                        >
                                            <SelectItem key="cash" startContent={<Banknote size={16} />}>Efectivo</SelectItem>
                                            <SelectItem key="card" startContent={<CreditCard size={16} />}>Tarjeta</SelectItem>
                                            <SelectItem key="transfer" startContent={<DollarSign size={16} />}>Transferencia</SelectItem>
                                            <SelectItem key="mixed">Mixto</SelectItem>
                                        </Select>

                                        <Select
                                            label="Estado"
                                            selectedKeys={[formData.status]}
                                            onSelectionChange={(keys) => handleInputChange('status', Array.from(keys)[0])}
                                            variant="bordered"
                                        >
                                            <SelectItem key="confirmed" startContent={<CheckCircle size={16} />}>Confirmado</SelectItem>
                                            <SelectItem key="pending" startContent={<Clock size={16} />}>Pendiente</SelectItem>
                                            <SelectItem key="cancelled" startContent={<AlertTriangle size={16} />}>Cancelado</SelectItem>
                                        </Select>
                                    </div>

                                    <Input
                                        label="Referencia"
                                        placeholder="Número de referencia o folio"
                                        value={formData.reference}
                                        onChange={(e) => handleInputChange('reference', e.target.value)}
                                        variant="bordered"
                                    />

                                    <Textarea
                                        label="Notas adicionales"
                                        placeholder="Información adicional..."
                                        value={formData.notes}
                                        onChange={(e) => handleInputChange('notes', e.target.value)}
                                        variant="bordered"
                                    />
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

            {/* Modal de confirmación de eliminación */}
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
                                <p>¿Está seguro que desea eliminar esta transacción?</p>
                                <div className="p-3 bg-danger-50 rounded-lg mt-2">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="font-medium">{selectedTransaction?.description}</p>
                                            <p className="text-small text-default-500">{selectedTransaction?.reference}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className={`font-bold ${selectedTransaction?.type === 'income' ? 'text-success' : 'text-danger'}`}>
                                                {selectedTransaction?.type === 'income' ? '+' : '-'}{formatCurrency(selectedTransaction?.amount || 0)}
                                            </p>
                                            <Chip 
                                                color={getTypeColor(selectedTransaction?.type)} 
                                                size="sm" 
                                                variant="flat"
                                            >
                                                {selectedTransaction?.typeDisplay}
                                            </Chip>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-small text-default-500 mt-2">
                                    Esta acción no se puede deshacer. Se eliminará el registro permanentemente.
                                </p>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="default" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="danger" onPress={handleDelete}>
                                    Eliminar Transacción
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal de detalle de transacción */}
            <Modal isOpen={isDetailOpen} onOpenChange={onDetailOpenChange} size="3xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center justify-between w-full">
                                    <div>
                                        <h3 className="text-lg font-semibold">{selectedTransaction?.description}</h3>
                                        <p className="text-small text-default-500">
                                            {selectedTransaction?.reference}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Chip 
                                            color={getTypeColor(selectedTransaction?.type)} 
                                            variant="flat"
                                            startContent={getTypeIcon(selectedTransaction?.type)}
                                        >
                                            {selectedTransaction?.typeDisplay}
                                        </Chip>
                                        <p className={`text-2xl font-bold ${selectedTransaction?.type === 'income' ? 'text-success' : 'text-danger'}`}>
                                            {selectedTransaction?.type === 'income' ? '+' : '-'}{formatCurrency(selectedTransaction?.amount || 0)}
                                        </p>
                                    </div>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                {selectedTransaction && (
                                    <div className="space-y-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Card>
                                                <CardBody className="p-4">
                                                    <h4 className="font-medium mb-3 flex items-center gap-2">
                                                        <FileText size={20} />
                                                        Información General
                                                    </h4>
                                                    <div className="space-y-3">
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Categoría:</span>
                                                            <div className="flex items-center gap-2">
                                                                {getCategoryIcon(selectedTransaction.category, selectedTransaction.type)}
                                                                <span className="text-small font-medium">{selectedTransaction.categoryDisplay}</span>
                                                            </div>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Fecha:</span>
                                                            <span className="text-small font-medium">{formatDate(selectedTransaction.date)} - {selectedTransaction.time}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Estado:</span>
                                                            <Chip color={getStatusColor(selectedTransaction.status)} variant="flat" size="sm">
                                                                {selectedTransaction.statusDisplay}
                                                            </Chip>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Método de pago:</span>
                                                            <span className="text-small font-medium">{selectedTransaction.paymentMethodDisplay}</span>
                                                        </div>
                                                    </div>
                                                </CardBody>
                                            </Card>

                                            <Card>
                                                <CardBody className="p-4">
                                                    <h4 className="font-medium mb-3 flex items-center gap-2">
                                                        <Calculator size={20} />
                                                        Detalles Financieros
                                                    </h4>
                                                    <div className="space-y-3">
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Monto:</span>
                                                            <span className={`text-lg font-bold ${selectedTransaction.type === 'income' ? 'text-success' : 'text-danger'}`}>
                                                                {selectedTransaction.type === 'income' ? '+' : '-'}{formatCurrency(selectedTransaction.amount)}
                                                            </span>
                                                        </div>
                                                        {selectedTransaction.details && Object.entries(selectedTransaction.details).map(([key, value]) => (
                                                            <div key={key} className="flex justify-between">
                                                                <span className="text-small text-default-500 capitalize">{key}:</span>
                                                                <span className="text-small font-medium">{formatCurrency(value)}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </CardBody>
                                            </Card>
                                        </div>

                                        {selectedTransaction.notes && (
                                            <Card>
                                                <CardBody className="p-4">
                                                    <h4 className="font-medium mb-2">Notas</h4>
                                                    <p className="text-default-600">{selectedTransaction.notes}</p>
                                                </CardBody>
                                            </Card>
                                        )}

                                        <div className="flex justify-between text-small text-default-500">
                                            <span>Creado por: {selectedTransaction.createdBy} - {selectedTransaction.createdAt}</span>
                                            <span>Actualizado: {selectedTransaction.updatedAt}</span>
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
                                    handleEditClick(selectedTransaction);
                                }}>
                                    Editar
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}