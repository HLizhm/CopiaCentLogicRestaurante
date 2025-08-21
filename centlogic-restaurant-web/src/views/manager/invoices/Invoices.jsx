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
    DateRangePicker
} from "@heroui/react";
import { useState, useMemo } from "react";
import { 
    Search,
    Filter,
    Plus,
    Edit,
    Trash2,
    Eye,
    FileText,
    Download,
    Users,
    CreditCard,
    CheckCircle,
    XCircle,
    AlertTriangle,
    MoreVertical,
    RefreshCw,
    Settings,
    Clock,
    TrendingUp,
    DollarSign,
    Calendar,
    Star,
    Receipt,
    Printer,
    Send,
    Archive,
    Banknote,
    PieChart
} from "lucide-react";

export default function Invoices(){
    const { isOpen: isAddOpen, onOpen: onAddOpen, onOpenChange: onAddOpenChange } = useDisclosure();
    const { isOpen: isEditOpen, onOpen: onEditOpen, onOpenChange: onEditOpenChange } = useDisclosure();
    const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onOpenChange: onDeleteOpenChange } = useDisclosure();
    const { isOpen: isDetailOpen, onOpen: onDetailOpen, onOpenChange: onDetailOpenChange } = useDisclosure();
    
    const [selectedInvoice, setSelectedInvoice] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [paymentMethodFilter, setPaymentMethodFilter] = useState("all");
    const [dateRange, setDateRange] = useState(null);
    const [formData, setFormData] = useState({
        customer: "",
        total: "",
        paymentMethod: "",
        status: "pending",
        notes: ""
    });

    // Mock data para facturas - Principio 1: Visibilidad del estado del sistema
    const [invoices, setInvoices] = useState([
        {
            id: "INV-001",
            number: "2024-001",
            customer: {
                name: "Juan Pérez",
                email: "juan.perez@email.com",
                phone: "+52 55 1234-5678",
                address: "Av. Reforma 123, CDMX"
            },
            date: "2024-08-17",
            dueDate: "2024-08-31",
            total: 1250.50,
            subtotal: 1086.21,
            tax: 164.29,
            discount: 0,
            status: "paid",
            statusDisplay: "Pagada",
            paymentMethod: "credit_card",
            paymentMethodDisplay: "Tarjeta de Crédito",
            items: [
                { name: "Mesa para 4 personas", quantity: 1, price: 850.00 },
                { name: "Servicio de mesero", quantity: 2, price: 200.00 },
                { name: "Propina sugerida", quantity: 1, price: 36.21 }
            ],
            paymentDate: "2024-08-17",
            waiter: "Carlos Mendez",
            table: "Mesa 5",
            notes: "Cliente frecuente, descuento aplicado",
            createdAt: "17/08/2024 14:30",
            updatedAt: "17/08/2024 16:45"
        },
        {
            id: "INV-002",
            number: "2024-002",
            customer: {
                name: "María García",
                email: "maria.garcia@email.com",
                phone: "+52 55 2345-6789",
                address: "Calle Madero 456, CDMX"
            },
            date: "2024-08-16",
            dueDate: "2024-08-30",
            total: 890.25,
            subtotal: 773.49,
            tax: 116.76,
            discount: 50.00,
            status: "pending",
            statusDisplay: "Pendiente",
            paymentMethod: "cash",
            paymentMethodDisplay: "Efectivo",
            items: [
                { name: "Mesa para 2 personas", quantity: 1, price: 650.00 },
                { name: "Bebidas especiales", quantity: 3, price: 173.49 }
            ],
            paymentDate: null,
            waiter: "Ana López",
            table: "Mesa 12",
            notes: "Solicita factura fiscal",
            createdAt: "16/08/2024 19:15",
            updatedAt: "16/08/2024 19:15"
        },
        {
            id: "INV-003",
            number: "2024-003",
            customer: {
                name: "Carlos Ruiz",
                email: "carlos.ruiz@empresa.com",
                phone: "+52 55 3456-7890",
                address: "Zona Rosa 789, CDMX"
            },
            date: "2024-08-15",
            dueDate: "2024-08-29",
            total: 2150.00,
            subtotal: 1869.57,
            tax: 280.43,
            discount: 100.00,
            status: "overdue",
            statusDisplay: "Vencida",
            paymentMethod: "transfer",
            paymentMethodDisplay: "Transferencia",
            items: [
                { name: "Mesa VIP para 6 personas", quantity: 1, price: 1500.00 },
                { name: "Servicio premium", quantity: 1, price: 350.00 },
                { name: "Cena especial", quantity: 6, price: 119.57 }
            ],
            paymentDate: null,
            waiter: "Sofia Ramírez",
            table: "Mesa VIP 1",
            notes: "Evento empresarial, requiere seguimiento",
            createdAt: "15/08/2024 20:45",
            updatedAt: "17/08/2024 09:30"
        },
        {
            id: "INV-004",
            number: "2024-004",
            customer: {
                name: "Ana Martínez",
                email: "ana.martinez@email.com",
                phone: "+52 55 4567-8901",
                address: "Polanco 321, CDMX"
            },
            date: "2024-08-14",
            dueDate: "2024-08-28",
            total: 675.75,
            subtotal: 587.34,
            tax: 88.41,
            discount: 25.00,
            status: "cancelled",
            statusDisplay: "Cancelada",
            paymentMethod: "debit_card",
            paymentMethodDisplay: "Tarjeta de Débito",
            items: [
                { name: "Mesa para 3 personas", quantity: 1, price: 550.00 },
                { name: "Postres especiales", quantity: 3, price: 62.34 }
            ],
            paymentDate: null,
            waiter: "Luis Torres",
            table: "Mesa 8",
            notes: "Cancelada por el cliente, reembolso procesado",
            createdAt: "14/08/2024 18:20",
            updatedAt: "14/08/2024 19:45"
        },
        {
            id: "INV-005",
            number: "2024-005",
            customer: {
                name: "Pedro Sánchez",
                email: "pedro.sanchez@email.com",
                phone: "+52 55 5678-9012",
                address: "Centro Histórico 654, CDMX"
            },
            date: "2024-08-13",
            dueDate: "2024-08-27",
            total: 1980.50,
            subtotal: 1722.17,
            tax: 258.33,
            discount: 75.00,
            status: "paid",
            statusDisplay: "Pagada",
            paymentMethod: "credit_card",
            paymentMethodDisplay: "Tarjeta de Crédito",
            items: [
                { name: "Mesa familiar para 8 personas", quantity: 1, price: 1200.00 },
                { name: "Menú especial del chef", quantity: 8, price: 597.17 }
            ],
            paymentDate: "2024-08-13",
            waiter: "Carmen Vega",
            table: "Mesa 15",
            notes: "Celebración familiar, servicio excelente",
            createdAt: "13/08/2024 13:15",
            updatedAt: "13/08/2024 15:30"
        },
        {
            id: "INV-006",
            number: "2024-006",
            customer: {
                name: "Laura Jiménez",
                email: "laura.jimenez@email.com",
                phone: "+52 55 6789-0123",
                address: "Santa Fe 987, CDMX"
            },
            date: "2024-08-12",
            dueDate: "2024-08-26",
            total: 445.25,
            subtotal: 387.17,
            tax: 58.08,
            discount: 0,
            status: "partial",
            statusDisplay: "Pago Parcial",
            paymentMethod: "cash",
            paymentMethodDisplay: "Efectivo",
            items: [
                { name: "Mesa para 2 personas", quantity: 1, price: 300.00 },
                { name: "Aperitivos", quantity: 1, price: 87.17 }
            ],
            paymentDate: "2024-08-12",
            waiter: "Roberto Silva",
            table: "Mesa 3",
            notes: "Pago parcial de $200, pendiente $245.25",
            createdAt: "12/08/2024 16:45",
            updatedAt: "12/08/2024 17:20"
        },
        {
            id: "INV-007",
            number: "2024-007",
            customer: {
                name: "Miguel Torres",
                email: "miguel.torres@email.com",
                phone: "+52 55 7890-1234",
                address: "Coyoacán 147, CDMX"
            },
            date: "2024-08-11",
            dueDate: "2024-08-25",
            total: 1125.00,
            subtotal: 978.26,
            tax: 146.74,
            discount: 30.00,
            status: "paid",
            statusDisplay: "Pagada",
            paymentMethod: "transfer",
            paymentMethodDisplay: "Transferencia",
            items: [
                { name: "Mesa para 5 personas", quantity: 1, price: 750.00 },
                { name: "Vinos y licores", quantity: 1, price: 258.26 }
            ],
            paymentDate: "2024-08-11",
            waiter: "Diana Morales",
            table: "Mesa 7",
            notes: "Cliente empresarial, pago puntual",
            createdAt: "11/08/2024 20:10",
            updatedAt: "11/08/2024 21:05"
        }
    ]);

    // Estadísticas generales - Principio 1: Visibilidad del estado del sistema
    const statistics = useMemo(() => {
        const totalInvoices = invoices.length;
        const totalAmount = invoices.reduce((sum, inv) => sum + inv.total, 0);
        const paidInvoices = invoices.filter(inv => inv.status === 'paid');
        const pendingInvoices = invoices.filter(inv => inv.status === 'pending');
        const overdueInvoices = invoices.filter(inv => inv.status === 'overdue');
        const paidAmount = paidInvoices.reduce((sum, inv) => sum + inv.total, 0);
        const pendingAmount = pendingInvoices.reduce((sum, inv) => sum + inv.total, 0);
        const avgInvoiceAmount = totalAmount / totalInvoices;
        
        return {
            totalInvoices,
            totalAmount,
            paidAmount,
            pendingAmount,
            paidInvoices: paidInvoices.length,
            pendingInvoices: pendingInvoices.length,
            overdueInvoices: overdueInvoices.length,
            avgInvoiceAmount,
            collectionRate: ((paidAmount / totalAmount) * 100).toFixed(1)
        };
    }, [invoices]);

    // Filtros aplicados con fecha - Principio 3: Control del usuario y libertad
    const filteredInvoices = useMemo(() => {
        return invoices.filter(invoice => {
            const matchesSearch = searchTerm === "" || 
                invoice.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                invoice.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                invoice.customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                invoice.waiter.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesStatus = statusFilter === "all" || invoice.status === statusFilter;
            
            const matchesPaymentMethod = paymentMethodFilter === "all" || invoice.paymentMethod === paymentMethodFilter;
            
            // Filtro por rango de fecha
            const matchesDateRange = !dateRange || (
                dateRange.start && dateRange.end &&
                new Date(invoice.date) >= new Date(dateRange.start.toString()) &&
                new Date(invoice.date) <= new Date(dateRange.end.toString())
            );
            
            return matchesSearch && matchesStatus && matchesPaymentMethod && matchesDateRange;
        });
    }, [invoices, searchTerm, statusFilter, paymentMethodFilter, dateRange]);

    // Principio 2: Relación entre el sistema y el mundo real
    const getStatusIcon = (status) => ({
        "paid": <CheckCircle size={16} />,
        "pending": <Clock size={16} />,
        "overdue": <AlertTriangle size={16} />,
        "cancelled": <XCircle size={16} />,
        "partial": <PieChart size={16} />
    })[status] || <FileText size={16} />;

    const getStatusColor = (status) => ({
        "paid": "success",
        "pending": "warning",
        "overdue": "danger",
        "cancelled": "default",
        "partial": "secondary"
    })[status] || "default";

    const getPaymentMethodIcon = (method) => ({
        "credit_card": <CreditCard size={16} />,
        "debit_card": <CreditCard size={16} />,
        "cash": <Banknote size={16} />,
        "transfer": <DollarSign size={16} />
    })[method] || <DollarSign size={16} />;

    const getPaymentMethodColor = (method) => ({
        "credit_card": "primary",
        "debit_card": "secondary", 
        "cash": "success",
        "transfer": "warning"
    })[method] || "default";

    // Manejo de formularios - Principio 5: Prevención de errores
    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const resetForm = () => {
        setFormData({
            customer: "",
            total: "",
            paymentMethod: "",
            status: "pending",
            notes: ""
        });
    };

    // CRUD Operations - Principio 9: Ayudar a reconocer, diagnosticar y recuperarse de errores
    const handleAdd = () => {
        const newInvoice = {
            id: `INV-${String(invoices.length + 1).padStart(3, '0')}`,
            number: `2024-${String(invoices.length + 1).padStart(3, '0')}`,
            customer: {
                name: formData.customer,
                email: `${formData.customer.toLowerCase().replace(' ', '.')}@email.com`,
                phone: "+52 55 0000-0000",
                address: "Dirección pendiente"
            },
            date: new Date().toISOString().split('T')[0],
            dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
            total: parseFloat(formData.total),
            subtotal: parseFloat(formData.total) * 0.87,
            tax: parseFloat(formData.total) * 0.13,
            discount: 0,
            status: formData.status,
            statusDisplay: getStatusDisplayName(formData.status),
            paymentMethod: formData.paymentMethod,
            paymentMethodDisplay: getPaymentMethodDisplayName(formData.paymentMethod),
            items: [
                { name: "Servicio de restaurante", quantity: 1, price: parseFloat(formData.total) * 0.87 }
            ],
            paymentDate: formData.status === 'paid' ? new Date().toISOString().split('T')[0] : null,
            waiter: "Sistema",
            table: "Asignación pendiente",
            notes: formData.notes,
            createdAt: new Date().toLocaleString('es-MX'),
            updatedAt: new Date().toLocaleString('es-MX')
        };
        
        setInvoices(prev => [newInvoice, ...prev]);
        resetForm();
        onAddOpenChange(false);
    };

    const handleEdit = () => {
        setInvoices(prev => prev.map(invoice => 
            invoice.id === selectedInvoice.id 
                ? {
                    ...invoice,
                    customer: {
                        ...invoice.customer,
                        name: formData.customer
                    },
                    total: parseFloat(formData.total),
                    subtotal: parseFloat(formData.total) * 0.87,
                    tax: parseFloat(formData.total) * 0.13,
                    status: formData.status,
                    statusDisplay: getStatusDisplayName(formData.status),
                    paymentMethod: formData.paymentMethod,
                    paymentMethodDisplay: getPaymentMethodDisplayName(formData.paymentMethod),
                    paymentDate: formData.status === 'paid' && !invoice.paymentDate ? 
                        new Date().toISOString().split('T')[0] : invoice.paymentDate,
                    notes: formData.notes,
                    updatedAt: new Date().toLocaleString('es-MX')
                }
                : invoice
        ));
        resetForm();
        setSelectedInvoice(null);
        onEditOpenChange(false);
    };

    const handleDelete = () => {
        setInvoices(prev => prev.filter(invoice => invoice.id !== selectedInvoice.id));
        setSelectedInvoice(null);
        onDeleteOpenChange(false);
    };

    const getStatusDisplayName = (status) => ({
        "paid": "Pagada",
        "pending": "Pendiente",
        "overdue": "Vencida",
        "cancelled": "Cancelada",
        "partial": "Pago Parcial"
    })[status] || status;

    const getPaymentMethodDisplayName = (method) => ({
        "credit_card": "Tarjeta de Crédito",
        "debit_card": "Tarjeta de Débito",
        "cash": "Efectivo",
        "transfer": "Transferencia"
    })[method] || method;

    // Handlers para abrir modales
    const handleAddClick = () => {
        resetForm();
        onAddOpen();
    };

    const handleEditClick = (invoice) => {
        setSelectedInvoice(invoice);
        setFormData({
            customer: invoice.customer.name,
            total: invoice.total.toString(),
            paymentMethod: invoice.paymentMethod,
            status: invoice.status,
            notes: invoice.notes
        });
        onEditOpen();
    };

    const handleDeleteClick = (invoice) => {
        setSelectedInvoice(invoice);
        onDeleteOpen();
    };

    const handleDetailClick = (invoice) => {
        setSelectedInvoice(invoice);
        onDetailOpen();
    };

    // Funciones auxiliares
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
                    <h1 className="text-2xl font-bold text-foreground">Gestión de Facturas</h1>
                    <p className="text-small text-default-500 mt-1">
                        Control completo de facturación y cobranza
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button 
                        color="primary" 
                        startContent={<Plus size={16} />}
                        onPress={handleAddClick}
                    >
                        Nueva Factura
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

            {/* Tarjetas de estadísticas - Principio 1: Visibilidad del estado del sistema */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <Card className="border-l-4 border-l-primary">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Total Facturas</p>
                                <p className="text-2xl font-bold text-primary">{statistics.totalInvoices}</p>
                                <p className="text-small text-default-400">{formatCurrency(statistics.totalAmount)}</p>
                            </div>
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <FileText className="text-primary" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-success">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Facturas Pagadas</p>
                                <p className="text-2xl font-bold text-success">{statistics.paidInvoices}</p>
                                <p className="text-small text-default-400">{formatCurrency(statistics.paidAmount)}</p>
                            </div>
                            <div className="p-2 bg-success/10 rounded-lg">
                                <CheckCircle className="text-success" size={24} />
                            </div>
                        </div>
                        <Progress 
                            value={statistics.collectionRate} 
                            color="success" 
                            className="mt-2"
                            size="sm"
                        />
                        <p className="text-tiny text-success mt-1">{statistics.collectionRate}% cobrado</p>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-warning">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Facturas Pendientes</p>
                                <p className="text-2xl font-bold text-warning">{statistics.pendingInvoices}</p>
                                <p className="text-small text-default-400">{formatCurrency(statistics.pendingAmount)}</p>
                            </div>
                            <div className="p-2 bg-warning/10 rounded-lg">
                                <Clock className="text-warning" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-danger">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Facturas Vencidas</p>
                                <p className="text-2xl font-bold text-danger">{statistics.overdueInvoices}</p>
                                <p className="text-small text-default-400">Promedio: {formatCurrency(statistics.avgInvoiceAmount)}</p>
                            </div>
                            <div className="p-2 bg-danger/10 rounded-lg">
                                <AlertTriangle className="text-danger" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>
            </div>

            {/* Controles de filtrado con fechas - Principio 3: Control del usuario y libertad */}
            <Card className="mb-6">
                <CardBody className="p-4">
                    <div className="flex flex-col lg:flex-row gap-4">
                        <Input
                            placeholder="Buscar por número, cliente, email o mesero..."
                            startContent={<Search size={16} />}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="lg:max-w-sm"
                            clearable
                        />

                        <DateRangePicker
                            label="Filtrar por rango de fecha"
                            className="lg:max-w-sm"
                            value={dateRange}
                            onChange={setDateRange}
                            startContent={<Calendar size={16} />}
                            clearable
                        />
                        
                        <Select
                            placeholder="Filtrar por estado"
                            selectedKeys={[statusFilter]}
                            onSelectionChange={(keys) => setStatusFilter(Array.from(keys)[0])}
                            className="lg:max-w-xs"
                        >
                            <SelectItem key="all">Todos los estados</SelectItem>
                            <SelectItem key="paid" startContent={<CheckCircle size={16} />}>Pagadas</SelectItem>
                            <SelectItem key="pending" startContent={<Clock size={16} />}>Pendientes</SelectItem>
                            <SelectItem key="overdue" startContent={<AlertTriangle size={16} />}>Vencidas</SelectItem>
                            <SelectItem key="partial" startContent={<PieChart size={16} />}>Pago Parcial</SelectItem>
                            <SelectItem key="cancelled" startContent={<XCircle size={16} />}>Canceladas</SelectItem>
                        </Select>

                        <Select
                            placeholder="Método de pago"
                            selectedKeys={[paymentMethodFilter]}
                            onSelectionChange={(keys) => setPaymentMethodFilter(Array.from(keys)[0])}
                            className="lg:max-w-xs"
                        >
                            <SelectItem key="all">Todos los métodos</SelectItem>
                            <SelectItem key="credit_card" startContent={<CreditCard size={16} />}>Tarjeta de Crédito</SelectItem>
                            <SelectItem key="debit_card" startContent={<CreditCard size={16} />}>Tarjeta de Débito</SelectItem>
                            <SelectItem key="cash" startContent={<Banknote size={16} />}>Efectivo</SelectItem>
                            <SelectItem key="transfer" startContent={<DollarSign size={16} />}>Transferencia</SelectItem>
                        </Select>

                        <div className="flex items-center gap-2 ml-auto">
                            <Chip color="default" variant="flat">
                                {filteredInvoices.length} facturas
                            </Chip>
                        </div>
                    </div>
                </CardBody>
            </Card>

            {/* Tabla principal - Principio 6: Reconocer en lugar de recordar */}
            <Card>
                <CardBody className="p-0">
                    <Table 
                        aria-label="Tabla de facturas"
                        classNames={{
                            wrapper: "min-h-[400px]",
                        }}
                    >
                        <TableHeader>
                            <TableColumn>FACTURA</TableColumn>
                            <TableColumn>CLIENTE</TableColumn>
                            <TableColumn>FECHA</TableColumn>
                            <TableColumn>TOTAL</TableColumn>
                            <TableColumn>ESTADO</TableColumn>
                            <TableColumn>MÉTODO PAGO</TableColumn>
                            <TableColumn>MESERO</TableColumn>
                            <TableColumn>ACCIONES</TableColumn>
                        </TableHeader>
                        <TableBody items={filteredInvoices}>
                            {(invoice) => (
                                <TableRow key={invoice.id}>
                                    <TableCell>
                                        <div>
                                            <p className="font-medium">{invoice.number}</p>
                                            <p className="text-small text-default-500">{invoice.id}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="font-medium">{invoice.customer.name}</p>
                                            <p className="text-small text-default-500">{invoice.customer.email}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="text-small font-medium">{formatDate(invoice.date)}</p>
                                            <p className="text-tiny text-default-400">
                                                Vence: {formatDate(invoice.dueDate)}
                                            </p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="font-bold text-lg">{formatCurrency(invoice.total)}</p>
                                            {invoice.discount > 0 && (
                                                <p className="text-tiny text-success">
                                                    Desc: -{formatCurrency(invoice.discount)}
                                                </p>
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Chip 
                                            color={getStatusColor(invoice.status)} 
                                            variant="flat"
                                            startContent={getStatusIcon(invoice.status)}
                                            size="sm"
                                        >
                                            {invoice.statusDisplay}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <Chip 
                                            color={getPaymentMethodColor(invoice.paymentMethod)} 
                                            variant="flat"
                                            startContent={getPaymentMethodIcon(invoice.paymentMethod)}
                                            size="sm"
                                        >
                                            {invoice.paymentMethodDisplay}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="text-small font-medium">{invoice.waiter}</p>
                                            <p className="text-tiny text-default-400">{invoice.table}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1">
                                            <Tooltip content="Ver detalle">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    onPress={() => handleDetailClick(invoice)}
                                                >
                                                    <Eye size={16} />
                                                </Button>
                                            </Tooltip>
                                            <Tooltip content="Descargar PDF">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    color="success"
                                                >
                                                    <Download size={16} />
                                                </Button>
                                            </Tooltip>
                                            <Tooltip content="Imprimir">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    color="secondary"
                                                >
                                                    <Printer size={16} />
                                                </Button>
                                            </Tooltip>
                                            <Tooltip content="Editar">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    onPress={() => handleEditClick(invoice)}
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
                                                    onPress={() => handleDeleteClick(invoice)}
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

            {/* Modal para agregar factura - Principio 7: Flexibilidad y eficiencia de uso */}
            <Modal isOpen={isAddOpen} onOpenChange={onAddOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <Plus size={20} />
                                    <span>Nueva Factura</span>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <Input
                                        label="Nombre del cliente"
                                        placeholder="Ej: Juan Pérez"
                                        value={formData.customer}
                                        onChange={(e) => handleInputChange('customer', e.target.value)}
                                        variant="bordered"
                                        isRequired
                                    />
                                    
                                    <Input
                                        label="Total de la factura"
                                        placeholder="0.00"
                                        value={formData.total}
                                        onChange={(e) => handleInputChange('total', e.target.value)}
                                        variant="bordered"
                                        type="number"
                                        step="0.01"
                                        startContent={<DollarSign size={16} />}
                                        isRequired
                                    />
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Select
                                            label="Método de pago"
                                            placeholder="Seleccione método"
                                            selectedKeys={formData.paymentMethod ? [formData.paymentMethod] : []}
                                            onSelectionChange={(keys) => handleInputChange('paymentMethod', Array.from(keys)[0])}
                                            variant="bordered"
                                            isRequired
                                        >
                                            <SelectItem key="credit_card" startContent={<CreditCard size={16} />}>Tarjeta de Crédito</SelectItem>
                                            <SelectItem key="debit_card" startContent={<CreditCard size={16} />}>Tarjeta de Débito</SelectItem>
                                            <SelectItem key="cash" startContent={<Banknote size={16} />}>Efectivo</SelectItem>
                                            <SelectItem key="transfer" startContent={<DollarSign size={16} />}>Transferencia</SelectItem>
                                        </Select>
                                        
                                        <Select
                                            label="Estado de la factura"
                                            placeholder="Seleccione estado"
                                            selectedKeys={[formData.status]}
                                            onSelectionChange={(keys) => handleInputChange('status', Array.from(keys)[0])}
                                            variant="bordered"
                                        >
                                            <SelectItem key="pending" startContent={<Clock size={16} />}>Pendiente</SelectItem>
                                            <SelectItem key="paid" startContent={<CheckCircle size={16} />}>Pagada</SelectItem>
                                            <SelectItem key="partial" startContent={<PieChart size={16} />}>Pago Parcial</SelectItem>
                                        </Select>
                                    </div>
                                    
                                    <Textarea
                                        label="Notas adicionales"
                                        placeholder="Observaciones, descuentos aplicados, etc."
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
                                    Crear Factura
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal para editar factura */}
            <Modal isOpen={isEditOpen} onOpenChange={onEditOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <Edit size={20} />
                                    <span>Editar Factura</span>
                                </div>
                                <p className="text-small text-default-500">
                                    {selectedInvoice?.number} - {selectedInvoice?.customer.name}
                                </p>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <Input
                                        label="Nombre del cliente"
                                        placeholder="Ej: Juan Pérez"
                                        value={formData.customer}
                                        onChange={(e) => handleInputChange('customer', e.target.value)}
                                        variant="bordered"
                                        isRequired
                                    />
                                    
                                    <Input
                                        label="Total de la factura"
                                        placeholder="0.00"
                                        value={formData.total}
                                        onChange={(e) => handleInputChange('total', e.target.value)}
                                        variant="bordered"
                                        type="number"
                                        step="0.01"
                                        startContent={<DollarSign size={16} />}
                                        isRequired
                                    />
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Select
                                            label="Método de pago"
                                            placeholder="Seleccione método"
                                            selectedKeys={formData.paymentMethod ? [formData.paymentMethod] : []}
                                            onSelectionChange={(keys) => handleInputChange('paymentMethod', Array.from(keys)[0])}
                                            variant="bordered"
                                            isRequired
                                        >
                                            <SelectItem key="credit_card" startContent={<CreditCard size={16} />}>Tarjeta de Crédito</SelectItem>
                                            <SelectItem key="debit_card" startContent={<CreditCard size={16} />}>Tarjeta de Débito</SelectItem>
                                            <SelectItem key="cash" startContent={<Banknote size={16} />}>Efectivo</SelectItem>
                                            <SelectItem key="transfer" startContent={<DollarSign size={16} />}>Transferencia</SelectItem>
                                        </Select>
                                        
                                        <Select
                                            label="Estado de la factura"
                                            placeholder="Seleccione estado"
                                            selectedKeys={[formData.status]}
                                            onSelectionChange={(keys) => handleInputChange('status', Array.from(keys)[0])}
                                            variant="bordered"
                                        >
                                            <SelectItem key="pending" startContent={<Clock size={16} />}>Pendiente</SelectItem>
                                            <SelectItem key="paid" startContent={<CheckCircle size={16} />}>Pagada</SelectItem>
                                            <SelectItem key="partial" startContent={<PieChart size={16} />}>Pago Parcial</SelectItem>
                                            <SelectItem key="overdue" startContent={<AlertTriangle size={16} />}>Vencida</SelectItem>
                                            <SelectItem key="cancelled" startContent={<XCircle size={16} />}>Cancelada</SelectItem>
                                        </Select>
                                    </div>
                                    
                                    <Textarea
                                        label="Notas adicionales"
                                        placeholder="Observaciones, descuentos aplicados, etc."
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
                                <p>¿Está seguro que desea eliminar esta factura?</p>
                                <div className="p-3 bg-danger-50 rounded-lg mt-2">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="font-medium">{selectedInvoice?.number}</p>
                                            <p className="text-small text-default-500">{selectedInvoice?.customer.name}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold">{formatCurrency(selectedInvoice?.total || 0)}</p>
                                            <Chip color={getStatusColor(selectedInvoice?.status)} size="sm" variant="flat">
                                                {selectedInvoice?.statusDisplay}
                                            </Chip>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-small text-default-500 mt-2">
                                    Esta acción no se puede deshacer. Se eliminará todo el historial de la factura.
                                </p>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="default" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="danger" onPress={handleDelete}>
                                    Eliminar Factura
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal de detalle de factura */}
            <Modal isOpen={isDetailOpen} onOpenChange={onDetailOpenChange} size="4xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center justify-between w-full">
                                    <div>
                                        <h3 className="text-lg font-semibold">Factura {selectedInvoice?.number}</h3>
                                        <p className="text-small text-default-500">
                                            {selectedInvoice?.customer.name}
                                        </p>
                                    </div>
                                    <Chip 
                                        color={getStatusColor(selectedInvoice?.status)} 
                                        variant="flat"
                                        startContent={getStatusIcon(selectedInvoice?.status)}
                                    >
                                        {selectedInvoice?.statusDisplay}
                                    </Chip>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                {selectedInvoice && (
                                    <div className="space-y-6">
                                        {/* Información del cliente */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Card>
                                                <CardBody className="p-4">
                                                    <h4 className="font-medium mb-3 flex items-center gap-2">
                                                        <Users size={20} />
                                                        Información del Cliente
                                                    </h4>
                                                    <div className="space-y-2">
                                                        <div>
                                                            <span className="text-small text-default-500">Nombre:</span>
                                                            <p className="font-medium">{selectedInvoice.customer.name}</p>
                                                        </div>
                                                        <div>
                                                            <span className="text-small text-default-500">Email:</span>
                                                            <p className="font-medium">{selectedInvoice.customer.email}</p>
                                                        </div>
                                                        <div>
                                                            <span className="text-small text-default-500">Teléfono:</span>
                                                            <p className="font-medium">{selectedInvoice.customer.phone}</p>
                                                        </div>
                                                        <div>
                                                            <span className="text-small text-default-500">Dirección:</span>
                                                            <p className="font-medium">{selectedInvoice.customer.address}</p>
                                                        </div>
                                                    </div>
                                                </CardBody>
                                            </Card>

                                            <Card>
                                                <CardBody className="p-4">
                                                    <h4 className="font-medium mb-3 flex items-center gap-2">
                                                        <Receipt size={20} />
                                                        Detalles de Facturación
                                                    </h4>
                                                    <div className="space-y-2">
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Fecha emisión:</span>
                                                            <span className="font-medium">{formatDate(selectedInvoice.date)}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Fecha vencimiento:</span>
                                                            <span className="font-medium">{formatDate(selectedInvoice.dueDate)}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Mesero:</span>
                                                            <span className="font-medium">{selectedInvoice.waiter}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Mesa:</span>
                                                            <span className="font-medium">{selectedInvoice.table}</span>
                                                        </div>
                                                        {selectedInvoice.paymentDate && (
                                                            <div className="flex justify-between">
                                                                <span className="text-small text-default-500">Fecha pago:</span>
                                                                <span className="font-medium text-success">
                                                                    {formatDate(selectedInvoice.paymentDate)}
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </CardBody>
                                            </Card>
                                        </div>

                                        {/* Items de la factura */}
                                        <Card>
                                            <CardBody className="p-4">
                                                <h4 className="font-medium mb-3">Detalle de Items</h4>
                                                <Table aria-label="Items de la factura">
                                                    <TableHeader>
                                                        <TableColumn>DESCRIPCIÓN</TableColumn>
                                                        <TableColumn>CANTIDAD</TableColumn>
                                                        <TableColumn>PRECIO UNIT.</TableColumn>
                                                        <TableColumn>TOTAL</TableColumn>
                                                    </TableHeader>
                                                    <TableBody>
                                                        {selectedInvoice.items.map((item, index) => (
                                                            <TableRow key={index}>
                                                                <TableCell>{item.name}</TableCell>
                                                                <TableCell>{item.quantity}</TableCell>
                                                                <TableCell>{formatCurrency(item.price / item.quantity)}</TableCell>
                                                                <TableCell>{formatCurrency(item.price)}</TableCell>
                                                            </TableRow>
                                                        ))}
                                                    </TableBody>
                                                </Table>
                                            </CardBody>
                                        </Card>

                                        {/* Resumen financiero */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                {selectedInvoice.notes && (
                                                    <Card>
                                                        <CardBody className="p-4">
                                                            <h4 className="font-medium mb-2">Notas</h4>
                                                            <p className="text-default-600">{selectedInvoice.notes}</p>
                                                        </CardBody>
                                                    </Card>
                                                )}
                                            </div>
                                            
                                            <Card>
                                                <CardBody className="p-4">
                                                    <h4 className="font-medium mb-3">Resumen</h4>
                                                    <div className="space-y-2">
                                                        <div className="flex justify-between">
                                                            <span>Subtotal:</span>
                                                            <span>{formatCurrency(selectedInvoice.subtotal)}</span>
                                                        </div>
                                                        {selectedInvoice.discount > 0 && (
                                                            <div className="flex justify-between text-success">
                                                                <span>Descuento:</span>
                                                                <span>-{formatCurrency(selectedInvoice.discount)}</span>
                                                            </div>
                                                        )}
                                                        <div className="flex justify-between">
                                                            <span>Impuestos (13%):</span>
                                                            <span>{formatCurrency(selectedInvoice.tax)}</span>
                                                        </div>
                                                        <Divider />
                                                        <div className="flex justify-between text-lg font-bold">
                                                            <span>Total:</span>
                                                            <span>{formatCurrency(selectedInvoice.total)}</span>
                                                        </div>
                                                        <div className="mt-3">
                                                            <Chip 
                                                                color={getPaymentMethodColor(selectedInvoice.paymentMethod)}
                                                                variant="flat"
                                                                startContent={getPaymentMethodIcon(selectedInvoice.paymentMethod)}
                                                                className="w-full"
                                                            >
                                                                {selectedInvoice.paymentMethodDisplay}
                                                            </Chip>
                                                        </div>
                                                    </div>
                                                </CardBody>
                                            </Card>
                                        </div>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cerrar
                                </Button>
                                <Button color="secondary" startContent={<Printer size={16} />}>
                                    Imprimir
                                </Button>
                                <Button color="success" startContent={<Download size={16} />}>
                                    Descargar PDF
                                </Button>
                                <Button color="primary" onPress={() => {
                                    onClose();
                                    handleEditClick(selectedInvoice);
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