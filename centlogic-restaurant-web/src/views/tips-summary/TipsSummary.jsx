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
    DatePicker,
    Checkbox,
    Progress,
    Divider,
    Avatar,
    ButtonGroup
} from "@heroui/react";
import { useState, useMemo } from "react";
import { 
    Search,
    Filter,
    Calendar,
    Download,
    Eye,
    DollarSign,
    TrendingUp,
    TrendingDown,
    Users,
    Clock,
    MapPin,
    User,
    FileText,
    RefreshCw,
    MoreVertical,
    PiggyBank,
    Percent,
    Target
} from "lucide-react";

export default function TipsSummary(){
    const { isOpen: isDetailOpen, onOpen: onDetailOpen, onOpenChange: onDetailOpenChange } = useDisclosure();
    const { isOpen: isExportOpen, onOpen: onExportOpen, onOpenChange: onExportOpenChange } = useDisclosure();
    const [selectedTip, setSelectedTip] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [dateRange, setDateRange] = useState("today");
    const [exactDate, setExactDate] = useState(null);
    const [waiterFilter, setWaiterFilter] = useState("all");
    const [sortDescriptor, setSortDescriptor] = useState({ column: "amount", direction: "descending" });
    
    // Mock data para propinas siguiendo principios de Nielsen
    const tipRecords = useMemo(() => [
        {
            id: "TIP-001",
            date: "17/08/25",
            time: "2:30 PM",
            waiter: { id: 12, name: "Carlos Mendez", avatar: "/avatars/carlos.jpg" },
            table: 5,
            orderTotal: 562.60,
            tipAmount: 84.39,
            tipPercentage: 15,
            paymentMethod: "card",
            customer: "Juan Pérez",
            status: "distributed"
        },
        {
            id: "TIP-002", 
            date: "17/08/25",
            time: "1:15 PM",
            waiter: { id: 8, name: "Ana García", avatar: "/avatars/ana.jpg" },
            table: 3,
            orderTotal: 425.80,
            tipAmount: 63.87,
            tipPercentage: 15,
            paymentMethod: "cash",
            customer: "María López",
            status: "pending"
        },
        {
            id: "TIP-003",
            date: "17/08/25", 
            time: "12:45 PM",
            waiter: { id: 15, name: "Roberto Silva", avatar: "/avatars/roberto.jpg" },
            table: 8,
            orderTotal: 850.00,
            tipAmount: 170.00,
            tipPercentage: 20,
            paymentMethod: "card", 
            customer: "Pedro Hernández",
            status: "distributed"
        },
        {
            id: "TIP-004",
            date: "16/08/25",
            time: "8:20 PM", 
            waiter: { id: 12, name: "Carlos Mendez", avatar: "/avatars/carlos.jpg" },
            table: 12,
            orderTotal: 720.50,
            tipAmount: 108.08,
            tipPercentage: 15,
            paymentMethod: "cash",
            customer: "Sofia Ramírez",
            status: "distributed"
        },
        {
            id: "TIP-005",
            date: "16/08/25",
            time: "7:15 PM",
            waiter: { id: 8, name: "Ana García", avatar: "/avatars/ana.jpg" },
            table: 6,
            orderTotal: 395.00,
            tipAmount: 79.00,
            tipPercentage: 20,
            paymentMethod: "card",
            customer: "Luis Torres",
            status: "pending"
        },
        {
            id: "TIP-006",
            date: "15/08/25",
            time: "6:30 PM",
            waiter: { id: 15, name: "Roberto Silva", avatar: "/avatars/roberto.jpg" },
            table: 4,
            orderTotal: 480.00,
            tipAmount: 96.00,
            tipPercentage: 20,
            paymentMethod: "card",
            customer: "Carmen Vega",
            status: "distributed"
        },
        {
            id: "TIP-007",
            date: "14/08/25",
            time: "9:45 PM",
            waiter: { id: 12, name: "Carlos Mendez", avatar: "/avatars/carlos.jpg" },
            table: 9,
            orderTotal: 620.00,
            tipAmount: 93.00,
            tipPercentage: 15,
            paymentMethod: "cash",
            customer: "Diego Morales",
            status: "distributed"
        },
        {
            id: "TIP-008",
            date: "13/08/25",
            time: "2:10 PM",
            waiter: { id: 8, name: "Ana García", avatar: "/avatars/ana.jpg" },
            table: 2,
            orderTotal: 340.50,
            tipAmount: 51.08,
            tipPercentage: 15,
            paymentMethod: "card",
            customer: "Isabella Cruz",
            status: "pending"
        }
    ], []);

    // Estadísticas computadas - Principio 1: Visibilidad del estado del sistema
    const statistics = useMemo(() => {
        const totalTips = tipRecords.reduce((sum, tip) => sum + tip.tipAmount, 0);
        const totalOrders = tipRecords.length;
        const averageTip = totalTips / totalOrders;
        const averagePercentage = tipRecords.reduce((sum, tip) => sum + tip.tipPercentage, 0) / totalOrders;
        const distributedTips = tipRecords.filter(tip => tip.status === "distributed").reduce((sum, tip) => sum + tip.tipAmount, 0);
        const pendingTips = tipRecords.filter(tip => tip.status === "pending").reduce((sum, tip) => sum + tip.tipAmount, 0);
        
        return {
            totalTips: totalTips.toFixed(2),
            totalOrders,
            averageTip: averageTip.toFixed(2),
            averagePercentage: averagePercentage.toFixed(1),
            distributedTips: distributedTips.toFixed(2),
            pendingTips: pendingTips.toFixed(2),
            distributionRate: ((distributedTips / totalTips) * 100).toFixed(1)
        };
    }, [tipRecords]);

    // Filtros aplicados - Principio 3: Control del usuario y libertad
    const filteredTips = useMemo(() => {
        return tipRecords.filter(tip => {
            const matchesSearch = searchTerm === "" || 
                tip.waiter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                tip.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
                tip.table.toString().includes(searchTerm);
            
            const matchesWaiter = waiterFilter === "all" || tip.waiter.id.toString() === waiterFilter;
            
            let matchesDate = true;
            
            // Si hay fecha exacta seleccionada, la usamos
            if (exactDate) {
                const selectedDateStr = exactDate.toLocaleDateString('es-MX', {
                    day: '2-digit',
                    month: '2-digit',
                    year: '2-digit'
                });
                matchesDate = tip.date === selectedDateStr;
            } 
            // Si no hay fecha exacta, usamos los filtros predefinidos
            else {
                matchesDate = dateRange === "all" || 
                    (dateRange === "today" && tip.date === "17/08/25") ||
                    (dateRange === "yesterday" && tip.date === "16/08/25") ||
                    (dateRange === "week" && ["17/08/25", "16/08/25"].includes(tip.date));
            }
            
            return matchesSearch && matchesWaiter && matchesDate;
        });
    }, [tipRecords, searchTerm, waiterFilter, dateRange, exactDate]);

    // Principio 2: Relación entre el sistema y el mundo real
    const getStatusColor = (status) => ({
        "distributed": "success",
        "pending": "warning", 
        "cancelled": "danger"
    })[status] || "default";

    const getStatusText = (status) => ({
        "distributed": "Distribuida",
        "pending": "Pendiente",
        "cancelled": "Cancelada"
    })[status] || status;

    const getPaymentIcon = (method) => method === "card" ? "💳" : "💵";

    const handleViewDetail = (tip) => {
        setSelectedTip(tip);
        onDetailOpen();
    };

    // Manejo de filtro de fecha - Principio 3: Control del usuario
    const handleDateRangeChange = (keys) => {
        const selectedRange = Array.from(keys)[0];
        setDateRange(selectedRange);
        
        // Si cambia a un filtro predefinido, limpiamos la fecha exacta
        if (selectedRange !== "exact") {
            setExactDate(null);
        }
    };

    const handleExactDateChange = (date) => {
        setExactDate(date);
        // Si selecciona fecha exacta, cambiamos el filtro
        if (date) {
            setDateRange("exact");
        }
    };

    const clearDateFilter = () => {
        setExactDate(null);
        setDateRange("today");
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header con información contextual - Principio 1: Visibilidad del estado */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Concentrado de Propinas</h1>
                    <p className="text-small text-default-500 mt-1">
                        Gestión y seguimiento de propinas del personal
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button 
                        color="primary" 
                        startContent={<RefreshCw size={16} />}
                        size="sm"
                    >
                        Actualizar
                    </Button>
                    <Button 
                        color="success" 
                        variant="bordered"
                        startContent={<Download size={16} />}
                        onPress={onExportOpen}
                        size="sm"
                    >
                        Exportar
                    </Button>
                </div>
            </div>

            {/* Tarjetas de estadísticas - Principio 1: Visibilidad del estado del sistema */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <Card className="border-l-4 border-l-primary">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Total Propinas</p>
                                <p className="text-2xl font-bold text-primary">${statistics.totalTips}</p>
                            </div>
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <DollarSign className="text-primary" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-success">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Promedio por Orden</p>
                                <p className="text-2xl font-bold text-success">${statistics.averageTip}</p>
                            </div>
                            <div className="p-2 bg-success/10 rounded-lg">
                                <Target className="text-success" size={24} />
                            </div>
                        </div>
                        <Progress 
                            value={parseFloat(statistics.averagePercentage)} 
                            maxValue={25}
                            color="success" 
                            className="mt-2"
                            size="sm"
                        />
                        <p className="text-tiny text-default-400 mt-1">{statistics.averagePercentage}% promedio</p>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-warning">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Pendientes</p>
                                <p className="text-2xl font-bold text-warning">${statistics.pendingTips}</p>
                            </div>
                            <div className="p-2 bg-warning/10 rounded-lg">
                                <Clock className="text-warning" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Tasa Distribución</p>
                                <p className="text-2xl font-bold text-secondary">{statistics.distributionRate}%</p>
                            </div>
                            <div className="p-2 bg-secondary/10 rounded-lg">
                                <Percent className="text-secondary" size={24} />
                            </div>
                        </div>
                        <Progress 
                            value={parseFloat(statistics.distributionRate)} 
                            color="secondary" 
                            className="mt-2"
                            size="sm"
                        />
                    </CardBody>
                </Card>
            </div>

            {/* Controles de filtrado - Principio 3: Control del usuario y libertad */}
            <Card className="mb-6">
                <CardBody className="p-4">
                    <div className="flex flex-col lg:flex-row gap-4">
                        <Input
                            placeholder="Buscar por mesero, cliente o mesa..."
                            startContent={<Search size={16} />}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="lg:max-w-xs"
                            clearable
                        />
                        
                        <Select
                            placeholder="Rango de fecha"
                            startContent={<Calendar size={16} />}
                            selectedKeys={[dateRange]}
                            onSelectionChange={handleDateRangeChange}
                            className="lg:max-w-xs"
                        >
                            <SelectItem key="today">Hoy</SelectItem>
                            <SelectItem key="yesterday">Ayer</SelectItem>
                            <SelectItem key="week">Esta semana</SelectItem>
                            <SelectItem key="month">Este mes</SelectItem>
                            <SelectItem key="exact">Fecha exacta</SelectItem>
                            <SelectItem key="all">Todas las fechas</SelectItem>
                        </Select>

                        {/* DatePicker para fecha exacta */}
                        {dateRange === "exact" && (
                            <div className="flex gap-2 items-center">
                                <DatePicker
                                    label="Seleccionar fecha"
                                    value={exactDate}
                                    onChange={handleExactDateChange}
                                    className="lg:max-w-xs"
                                    showMonthAndYearPickers
                                />
                                <Tooltip content="Limpiar filtro de fecha">
                                    <Button
                                        isIconOnly
                                        size="sm"
                                        variant="flat"
                                        onPress={clearDateFilter}
                                        className="min-w-8"
                                    >
                                        ✕
                                    </Button>
                                </Tooltip>
                            </div>
                        )}

                        <Select
                            placeholder="Filtrar por mesero"
                            startContent={<Users size={16} />}
                            selectedKeys={[waiterFilter]}
                            onSelectionChange={(keys) => setWaiterFilter(Array.from(keys)[0])}
                            className="lg:max-w-xs"
                        >
                            <SelectItem key="all">Todos los meseros</SelectItem>
                            <SelectItem key="12">Carlos Mendez</SelectItem>
                            <SelectItem key="8">Ana García</SelectItem>
                            <SelectItem key="15">Roberto Silva</SelectItem>
                        </Select>

                        <div className="flex items-center gap-2 ml-auto">
                            {/* Indicador de fecha exacta activa */}
                            {exactDate && (
                                <Chip 
                                    color="primary" 
                                    variant="flat" 
                                    size="sm"
                                    startContent={<Calendar size={14} />}
                                >
                                    {exactDate.toLocaleDateString('es-MX')}
                                </Chip>
                            )}
                            <Chip color="default" variant="flat">
                                {filteredTips.length} registros
                            </Chip>
                        </div>
                    </div>
                </CardBody>
            </Card>

            {/* Tabla principal - Principio 6: Reconocer en lugar de recordar */}
            <Card>
                <CardBody className="p-0">
                    <Table 
                        aria-label="Tabla de concentrado de propinas"
                        sortDescriptor={sortDescriptor}
                        onSortChange={setSortDescriptor}
                        classNames={{
                            wrapper: "min-h-[400px]",
                        }}
                    >
                        <TableHeader>
                            <TableColumn key="date" allowsSorting>FECHA</TableColumn>
                            <TableColumn key="waiter">MESERO</TableColumn>
                            <TableColumn key="table" allowsSorting>MESA</TableColumn>
                            <TableColumn key="customer">CLIENTE</TableColumn>
                            <TableColumn key="orderTotal" allowsSorting>TOTAL ORDEN</TableColumn>
                            <TableColumn key="tipAmount" allowsSorting>PROPINA</TableColumn>
                            <TableColumn key="percentage" allowsSorting>%</TableColumn>
                            <TableColumn key="payment">PAGO</TableColumn>
                            <TableColumn key="status">ESTADO</TableColumn>
                            <TableColumn key="actions">ACCIONES</TableColumn>
                        </TableHeader>
                        <TableBody items={filteredTips}>
                            {(tip) => (
                                <TableRow key={tip.id}>
                                    <TableCell>
                                        <div className="flex flex-col">
                                            <span className="text-small font-medium">{tip.date}</span>
                                            <span className="text-tiny text-default-400">{tip.time}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Avatar 
                                                src={tip.waiter.avatar} 
                                                name={tip.waiter.name}
                                                size="sm"
                                            />
                                            <span className="text-small font-medium">{tip.waiter.name}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Chip color="primary" variant="flat" size="sm">
                                            Mesa {tip.table}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <span className="text-small">{tip.customer}</span>
                                    </TableCell>
                                    <TableCell>
                                        <span className="text-small font-medium">${tip.orderTotal.toFixed(2)}</span>
                                    </TableCell>
                                    <TableCell>
                                        <span className="text-small font-bold text-success">${tip.tipAmount.toFixed(2)}</span>
                                    </TableCell>
                                    <TableCell>
                                        <Badge content={`${tip.tipPercentage}%`} color="secondary" size="sm">
                                            <div className="w-8 h-8"></div>
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Chip 
                                            variant="flat" 
                                            size="sm"
                                            startContent={getPaymentIcon(tip.paymentMethod)}
                                        >
                                            {tip.paymentMethod === "card" ? "Tarjeta" : "Efectivo"}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <Chip 
                                            color={getStatusColor(tip.status)} 
                                            variant="flat" 
                                            size="sm"
                                        >
                                            {getStatusText(tip.status)}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1">
                                            <Tooltip content="Ver detalle">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    onPress={() => handleViewDetail(tip)}
                                                >
                                                    <Eye size={16} />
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

            {/* Modal de detalle - Principio 8: Diseño estético y minimalista */}
            <Modal 
                isOpen={isDetailOpen} 
                onOpenChange={onDetailOpenChange}
                size="2xl"
                scrollBehavior="inside"
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-3">
                                    <DollarSign className="text-primary" size={24} />
                                    <div>
                                        <h3 className="text-lg font-semibold">Detalle de Propina</h3>
                                        <p className="text-small text-default-500">
                                            {selectedTip?.id} - {selectedTip?.date}
                                        </p>
                                    </div>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                {selectedTip && (
                                    <div className="space-y-6">
                                        {/* Información del mesero y mesa */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Card>
                                                <CardBody className="p-4">
                                                    <div className="flex items-center gap-3 mb-3">
                                                        <User className="text-primary" size={20} />
                                                        <h4 className="font-medium">Información del Mesero</h4>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <Avatar 
                                                            src={selectedTip.waiter.avatar} 
                                                            name={selectedTip.waiter.name}
                                                            size="md"
                                                        />
                                                        <div>
                                                            <p className="font-medium">{selectedTip.waiter.name}</p>
                                                            <p className="text-small text-default-500">ID: {selectedTip.waiter.id}</p>
                                                        </div>
                                                    </div>
                                                </CardBody>
                                            </Card>

                                            <Card>
                                                <CardBody className="p-4">
                                                    <div className="flex items-center gap-3 mb-3">
                                                        <MapPin className="text-secondary" size={20} />
                                                        <h4 className="font-medium">Información de Mesa</h4>
                                                    </div>
                                                    <div className="space-y-2">
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Mesa:</span>
                                                            <Chip color="primary" size="sm">Mesa {selectedTip.table}</Chip>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Cliente:</span>
                                                            <span className="text-small font-medium">{selectedTip.customer}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Hora:</span>
                                                            <span className="text-small">{selectedTip.time}</span>
                                                        </div>
                                                    </div>
                                                </CardBody>
                                            </Card>
                                        </div>

                                        {/* Información financiera */}
                                        <Card>
                                            <CardBody className="p-4">
                                                <div className="flex items-center gap-3 mb-4">
                                                    <DollarSign className="text-success" size={20} />
                                                    <h4 className="font-medium">Detalles Financieros</h4>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                    <div className="text-center p-3 bg-default-50 rounded-lg">
                                                        <p className="text-small text-default-500">Total de Orden</p>
                                                        <p className="text-xl font-bold">${selectedTip.orderTotal.toFixed(2)}</p>
                                                    </div>
                                                    <div className="text-center p-3 bg-success-50 rounded-lg">
                                                        <p className="text-small text-success-600">Propina Recibida</p>
                                                        <p className="text-xl font-bold text-success">${selectedTip.tipAmount.toFixed(2)}</p>
                                                    </div>
                                                    <div className="text-center p-3 bg-secondary-50 rounded-lg">
                                                        <p className="text-small text-secondary-600">Porcentaje</p>
                                                        <p className="text-xl font-bold text-secondary">{selectedTip.tipPercentage}%</p>
                                                    </div>
                                                </div>
                                                <Divider className="my-4" />
                                                <div className="flex justify-between items-center">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-small text-default-500">Método de pago:</span>
                                                        <Chip variant="flat" size="sm" startContent={getPaymentIcon(selectedTip.paymentMethod)}>
                                                            {selectedTip.paymentMethod === "card" ? "Tarjeta" : "Efectivo"}
                                                        </Chip>
                                                    </div>
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-small text-default-500">Estado:</span>
                                                        <Chip color={getStatusColor(selectedTip.status)} variant="flat" size="sm">
                                                            {getStatusText(selectedTip.status)}
                                                        </Chip>
                                                    </div>
                                                </div>
                                            </CardBody>
                                        </Card>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cerrar
                                </Button>
                                <Button color="primary" onPress={onClose}>
                                    Generar Reporte
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal de exportación - Principio 7: Flexibilidad y eficiencia de uso */}
            <Modal isOpen={isExportOpen} onOpenChange={onExportOpenChange}>
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <Download size={20} />
                                    <span>Exportar Concentrado de Propinas</span>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <div>
                                        <p className="text-small font-medium mb-2">Formato de exportación:</p>
                                        <div className="flex gap-2">
                                            <Button variant="flat" startContent={<FileText size={16} />}>
                                                Excel (.xlsx)
                                            </Button>
                                            <Button variant="flat" startContent={<FileText size={16} />}>
                                                PDF
                                            </Button>
                                            <Button variant="flat" startContent={<FileText size={16} />}>
                                                CSV
                                            </Button>
                                        </div>
                                    </div>
                                    <Divider />
                                    <div>
                                        <p className="text-small font-medium mb-2">Filtros aplicados:</p>
                                        <div className="space-y-1 text-small text-default-600">
                                            <p>• Rango: {
                                                exactDate 
                                                    ? `Fecha exacta: ${exactDate.toLocaleDateString('es-MX')}` 
                                                    : dateRange === "today" ? "Hoy" 
                                                    : dateRange === "yesterday" ? "Ayer"
                                                    : dateRange === "week" ? "Esta semana" 
                                                    : dateRange === "month" ? "Este mes"
                                                    : "Todas las fechas"
                                            }</p>
                                            <p>• Mesero: {waiterFilter === "all" ? "Todos" : "Filtrado"}</p>
                                            <p>• Búsqueda: {searchTerm || "Sin filtro de texto"}</p>
                                            <p>• Registros: {filteredTips.length} elementos</p>
                                        </div>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="primary" onPress={onClose}>
                                    Exportar
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}