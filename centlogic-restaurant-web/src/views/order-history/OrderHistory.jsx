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
    Dropdown,
    DropdownTrigger,
    DropdownMenu,
    DropdownItem,
    Pagination,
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
    Receipt,
    Mail,
    Trash2,
    MoreVertical,
    CheckSquare,
    Square,
    FileText,
    DollarSign,
    Clock,
    User,
    MapPin,
    ShoppingCart,
    Printer,
    RefreshCw,
    TrendingUp,
    Package
} from "lucide-react";

export default function OrderHistory(){
    const { isOpen: isDetailOpen, onOpen: onDetailOpen, onOpenChange: onDetailOpenChange } = useDisclosure();
    const { isOpen: isExportOpen, onOpen: onExportOpen, onOpenChange: onExportOpenChange } = useDisclosure();
    const { isOpen: isInvoiceOpen, onOpen: onInvoiceOpen, onOpenChange: onInvoiceOpenChange } = useDisclosure();
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [selectedKeys, setSelectedKeys] = useState(new Set([]));
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [dateRange, setDateRange] = useState("today");
    const [page, setPage] = useState(1);
    const [sortDescriptor, setSortDescriptor] = useState({ column: "date", direction: "descending" });
    
    const rowsPerPage = 10;

    // Mock data mejorada - Envuelto en useMemo para evitar recreación
    const orders = useMemo(() => [
        {
            id: "ORD-001",
            date: "12/05/25",
            time: "2:30 PM",
            table: 5,
            waiter: { id: 12, name: "Carlos Mendez" },
            customer: { name: "Juan Pérez", email: "juan.perez@gmail.com", phone: "555-0123" },
            items: [
                { name: "Frappe Oreo", quantity: 2, price: 85.00 },
                { name: "Tacos Pastor", quantity: 3, price: 95.00 },
                { name: "Torta Especial", quantity: 1, price: 120.00 }
            ],
            subtotal: 485.00,
            tax: 77.60,
            total: 562.60,
            payment: { method: "card", status: "paid" },
            status: "completed",
            notes: "Sin cebolla en tacos",
            duration: "45 min"
        },
        {
            id: "ORD-002",
            date: "12/05/25",
            time: "1:15 PM",
            table: 3,
            waiter: { id: 15, name: "Ana García" },
            customer: { name: "María López", email: "maria.lopez@gmail.com", phone: "555-0456" },
            items: [
                { name: "Ensalada César", quantity: 1, price: 150.00 },
                { name: "Agua mineral", quantity: 2, price: 25.00 }
            ],
            subtotal: 200.00,
            tax: 32.00,
            total: 232.00,
            payment: { method: "cash", status: "paid" },
            status: "completed",
            notes: "Aderezo aparte",
            duration: "30 min"
        },
        {
            id: "ORD-003",
            date: "12/05/25",
            time: "12:45 PM",
            table: 8,
            waiter: { id: 18, name: "Pedro Sánchez" },
            customer: { name: "Carlos Ruiz", email: "carlos.ruiz@gmail.com", phone: "555-0789" },
            items: [
                { name: "Hamburguesa Especial", quantity: 1, price: 180.00 },
                { name: "Papas Francesas", quantity: 1, price: 65.00 },
                { name: "Refresco", quantity: 2, price: 35.00 }
            ],
            subtotal: 315.00,
            tax: 50.40,
            total: 365.40,
            payment: { method: "transfer", status: "paid" },
            status: "completed",
            notes: "",
            duration: "35 min"
        },
        {
            id: "ORD-004",
            date: "11/05/25",
            time: "3:20 PM",
            table: 12,
            waiter: { id: 12, name: "Carlos Mendez" },
            customer: { name: "Laura Gómez", email: "laura.gomez@gmail.com", phone: "555-0321" },
            items: [
                { name: "Pizza Margherita", quantity: 1, price: 220.00 },
                { name: "Ensalada Mixta", quantity: 1, price: 90.00 }
            ],
            subtotal: 310.00,
            tax: 49.60,
            total: 359.60,
            payment: { method: "card", status: "paid" },
            status: "completed",
            notes: "Pizza sin cebolla",
            duration: "40 min"
        },
        {
            id: "ORD-005",
            date: "11/05/25",
            time: "11:30 AM",
            table: 2,
            waiter: { id: 15, name: "Ana García" },
            customer: { name: "Roberto Silva", email: "roberto.silva@gmail.com", phone: "555-0654" },
            items: [
                { name: "Desayuno Completo", quantity: 2, price: 125.00 },
                { name: "Jugo de Naranja", quantity: 2, price: 40.00 }
            ],
            subtotal: 330.00,
            tax: 52.80,
            total: 382.80,
            payment: { method: "cash", status: "paid" },
            status: "completed",
            notes: "Extra tocino",
            duration: "25 min"
        }
    ], []);

    const getStatusConfig = (status) => {
        switch (status) {
            case "completed":
                return { color: "success", label: "Completada", icon: "✓" };
            case "cancelled":
                return { color: "danger", label: "Cancelada", icon: "✗" };
            case "refunded":
                return { color: "warning", label: "Reembolsada", icon: "↩" };
            default:
                return { color: "default", label: "Desconocido", icon: "?" };
        }
    };

    const getPaymentMethodLabel = (method) => {
        const methods = {
            cash: "Efectivo",
            card: "Tarjeta",
            transfer: "Transferencia"
        };
        return methods[method] || method;
    };

    const filteredOrders = useMemo(() => {
        let filtered = orders;

        // Filtro por búsqueda
        if (searchTerm) {
            filtered = filtered.filter(order => 
                order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.waiter.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                order.table.toString().includes(searchTerm)
            );
        }

        // Filtro por estado
        if (statusFilter !== "all") {
            filtered = filtered.filter(order => order.status === statusFilter);
        }

        // Filtro por fecha (simplificado)
        if (dateRange === "today") {
            filtered = filtered.filter(order => order.date === "12/05/25");
        }

        return filtered;
    }, [orders, searchTerm, statusFilter, dateRange]);

    const sortedOrders = useMemo(() => {
        return [...filteredOrders].sort((a, b) => {
            const first = a[sortDescriptor.column];
            const second = b[sortDescriptor.column];
            const cmp = first < second ? -1 : first > second ? 1 : 0;
            return sortDescriptor.direction === "descending" ? -cmp : cmp;
        });
    }, [filteredOrders, sortDescriptor]);

    const paginatedOrders = useMemo(() => {
        const start = (page - 1) * rowsPerPage;
        const end = start + rowsPerPage;
        return sortedOrders.slice(start, end);
    }, [sortedOrders, page]);

    const pages = Math.ceil(sortedOrders.length / rowsPerPage);

    const handleViewOrder = (order) => {
        setSelectedOrder(order);
        onDetailOpen();
    };

    const handleInvoiceOrder = (order) => {
        setSelectedOrder(order);
        onInvoiceOpen();
    };

    const handleBulkAction = (action) => {
        console.log(`Acción ${action} para órdenes:`, Array.from(selectedKeys));
    };

    const calculateStats = () => {
        const totalRevenue = filteredOrders.reduce((sum, order) => sum + order.total, 0);
        const avgOrderValue = totalRevenue / (filteredOrders.length || 1);
        const totalOrders = filteredOrders.length;
        
        return { totalRevenue, avgOrderValue, totalOrders };
    };

    const stats = calculateStats();

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header con estadísticas */}
            <div className="flex flex-col gap-6 mb-6">
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground">Historial de Órdenes</h1>
                        <p className="text-default-600">Gestiona y consulta el historial completo de órdenes</p>
                    </div>
                    
                    <div className="flex gap-3">
                        <Button
                            color="primary"
                            variant="bordered"
                            startContent={<RefreshCw size={18} />}
                        >
                            Actualizar
                        </Button>
                        <Button
                            color="success"
                            startContent={<Download size={18} />}
                            onPress={onExportOpen}
                        >
                            Exportar
                        </Button>
                    </div>
                </div>

                {/* Tarjetas de estadísticas */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card>
                        <CardBody className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-success-100 rounded-lg">
                                    <DollarSign size={24} className="text-success" />
                                </div>
                                <div>
                                    <p className="text-sm text-default-600">Ingresos Totales</p>
                                    <p className="text-2xl font-bold text-success">
                                        ${stats.totalRevenue.toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                    
                    <Card>
                        <CardBody className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary-100 rounded-lg">
                                    <ShoppingCart size={24} className="text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-default-600">Total Órdenes</p>
                                    <p className="text-2xl font-bold text-primary">{stats.totalOrders}</p>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                    
                    <Card>
                        <CardBody className="p-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-warning-100 rounded-lg">
                                    <TrendingUp size={24} className="text-warning" />
                                </div>
                                <div>
                                    <p className="text-sm text-default-600">Promedio por Orden</p>
                                    <p className="text-2xl font-bold text-warning">
                                        ${stats.avgOrderValue.toFixed(2)}
                                    </p>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </div>

            {/* Controles y filtros */}
            <Card className="mb-6">
                <CardBody className="p-6">
                    <div className="flex flex-col lg:flex-row gap-4">
                        {/* Búsqueda */}
                        <Input
                            placeholder="Buscar por ID, cliente, mesero o mesa..."
                            value={searchTerm}
                            onValueChange={setSearchTerm}
                            startContent={<Search size={18} />}
                            className="flex-1"
                            size="sm"
                        />
                        
                        {/* Filtro por estado */}
                        <Select 
                            placeholder="Estado"
                            selectedKeys={[statusFilter]}
                            onSelectionChange={(keys) => setStatusFilter(Array.from(keys)[0] || "all")}
                            className="w-full lg:w-48"
                            size="sm"
                            startContent={<Filter size={18} />}
                        >
                            <SelectItem key="all">Todos los estados</SelectItem>
                            <SelectItem key="completed">Completadas</SelectItem>
                            <SelectItem key="cancelled">Canceladas</SelectItem>
                            <SelectItem key="refunded">Reembolsadas</SelectItem>
                        </Select>
                        
                        {/* Filtro por fecha */}
                        <Select 
                            placeholder="Período"
                            selectedKeys={[dateRange]}
                            onSelectionChange={(keys) => setDateRange(Array.from(keys)[0] || "today")}
                            className="w-full lg:w-48"
                            size="sm"
                            startContent={<Calendar size={18} />}
                        >
                            <SelectItem key="today">Hoy</SelectItem>
                            <SelectItem key="yesterday">Ayer</SelectItem>
                            <SelectItem key="week">Esta semana</SelectItem>
                            <SelectItem key="month">Este mes</SelectItem>
                            <SelectItem key="all">Todas las fechas</SelectItem>
                        </Select>
                    </div>
                    
                    {/* Acciones masivas */}
                    {selectedKeys.size > 0 && (
                        <div className="flex items-center gap-3 mt-4 p-3 bg-primary-50 rounded-lg">
                            <p className="text-sm font-medium">
                                {selectedKeys.size} órdenes seleccionadas
                            </p>
                            <ButtonGroup size="sm" variant="flat">
                                <Button
                                    startContent={<FileText size={16} />}
                                    onPress={() => handleBulkAction("invoice")}
                                    color="success"
                                >
                                    Facturar
                                </Button>
                                <Button
                                    startContent={<Download size={16} />}
                                    onPress={() => handleBulkAction("export")}
                                >
                                    Exportar
                                </Button>
                                <Button
                                    startContent={<Printer size={16} />}
                                    onPress={() => handleBulkAction("print")}
                                >
                                    Imprimir
                                </Button>
                                <Button
                                    startContent={<Mail size={16} />}
                                    onPress={() => handleBulkAction("email")}
                                >
                                    Enviar
                                </Button>
                            </ButtonGroup>
                        </div>
                    )}
                </CardBody>
            </Card>

            {/* Tabla de órdenes */}
            <Card>
                <CardBody className="p-0">
                    <Table 
                        aria-label="Historial de órdenes"
                        selectionMode="multiple"
                        selectedKeys={selectedKeys}
                        onSelectionChange={setSelectedKeys}
                        sortDescriptor={sortDescriptor}
                        onSortChange={setSortDescriptor}
                        classNames={{
                            wrapper: "min-h-[400px]",
                        }}
                    >
                        <TableHeader>
                            <TableColumn key="select" width={50}>
                                <Checkbox
                                    isSelected={selectedKeys === "all"}
                                    onValueChange={(checked) => {
                                        if (checked) {
                                            setSelectedKeys(new Set(paginatedOrders.map(order => order.id)));
                                        } else {
                                            setSelectedKeys(new Set());
                                        }
                                    }}
                                />
                            </TableColumn>
                            <TableColumn key="date" allowsSorting>FECHA</TableColumn>
                            <TableColumn key="id">ORDEN</TableColumn>
                            <TableColumn key="table">MESA</TableColumn>
                            <TableColumn key="customer">CLIENTE</TableColumn>
                            <TableColumn key="waiter">MESERO</TableColumn>
                            <TableColumn key="total" allowsSorting>TOTAL</TableColumn>
                            <TableColumn key="status">ESTADO</TableColumn>
                            <TableColumn key="actions" width={100}>ACCIONES</TableColumn>
                        </TableHeader>
                        
                        <TableBody>
                            {paginatedOrders.map((order) => {
                                const statusConfig = getStatusConfig(order.status);
                                
                                return (
                                    <TableRow key={order.id}>
                                        <TableCell>
                                            <Checkbox
                                                isSelected={selectedKeys.has(order.id)}
                                                onValueChange={(checked) => {
                                                    const newSelectedKeys = new Set(selectedKeys);
                                                    if (checked) {
                                                        newSelectedKeys.add(order.id);
                                                    } else {
                                                        newSelectedKeys.delete(order.id);
                                                    }
                                                    setSelectedKeys(newSelectedKeys);
                                                }}
                                            />
                                        </TableCell>
                                        
                                        <TableCell>
                                            <div>
                                                <p className="font-medium">{order.date}</p>
                                                <p className="text-sm text-default-500">{order.time}</p>
                                            </div>
                                        </TableCell>
                                        
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Package size={16} className="text-primary" />
                                                <span className="font-mono font-medium">{order.id}</span>
                                            </div>
                                        </TableCell>
                                        
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <MapPin size={16} className="text-default-400" />
                                                <span className="font-bold">Mesa {order.table}</span>
                                            </div>
                                        </TableCell>
                                        
                                        <TableCell>
                                            <div>
                                                <p className="font-medium">{order.customer.name}</p>
                                                <p className="text-sm text-default-500">{order.customer.email}</p>
                                            </div>
                                        </TableCell>
                                        
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Avatar 
                                                    name={order.waiter.name} 
                                                    size="sm"
                                                    className="w-6 h-6 text-xs"
                                                />
                                                <div>
                                                    <p className="text-sm font-medium">{order.waiter.name}</p>
                                                    <p className="text-xs text-default-500">ID: {order.waiter.id}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        
                                        <TableCell>
                                            <div>
                                                <p className="font-bold text-lg text-success">
                                                    ${order.total.toFixed(2)}
                                                </p>
                                                <p className="text-xs text-default-500">
                                                    {getPaymentMethodLabel(order.payment.method)}
                                                </p>
                                            </div>
                                        </TableCell>
                                        
                                        <TableCell>
                                            <Chip
                                                color={statusConfig.color}
                                                variant="flat"
                                                size="sm"
                                            >
                                                {statusConfig.icon} {statusConfig.label}
                                            </Chip>
                                        </TableCell>
                                        
                                        <TableCell>
                                            <div className="flex items-center gap-2">
                                                <Tooltip content="Facturar">
                                                    <Button
                                                        isIconOnly
                                                        color="success"
                                                        variant="flat"
                                                        size="sm"
                                                        onPress={() => handleInvoiceOrder(order)}
                                                    >
                                                        <FileText size={16} />
                                                    </Button>
                                                </Tooltip>
                                                
                                                <Dropdown>
                                                    <DropdownTrigger>
                                                        <Button
                                                            isIconOnly
                                                            variant="light"
                                                            size="sm"
                                                        >
                                                            <MoreVertical size={16} />
                                                        </Button>
                                                    </DropdownTrigger>
                                                    <DropdownMenu>
                                                        <DropdownItem 
                                                            key="view"
                                                            startContent={<Eye size={16} />}
                                                            onPress={() => handleViewOrder(order)}
                                                        >
                                                            Ver detalles
                                                        </DropdownItem>
                                                        <DropdownItem 
                                                            key="receipt"
                                                            startContent={<Receipt size={16} />}
                                                        >
                                                            Imprimir ticket
                                                        </DropdownItem>
                                                        <DropdownItem 
                                                            key="email"
                                                            startContent={<Mail size={16} />}
                                                        >
                                                            Enviar por email
                                                        </DropdownItem>
                                                        <DropdownItem 
                                                            key="duplicate"
                                                            startContent={<FileText size={16} />}
                                                        >
                                                            Duplicar orden
                                                        </DropdownItem>
                                                    </DropdownMenu>
                                                </Dropdown>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                    
                    {/* Paginación */}
                    <div className="flex justify-between items-center p-4">
                        <p className="text-sm text-default-500">
                            Mostrando {((page - 1) * rowsPerPage) + 1} a {Math.min(page * rowsPerPage, sortedOrders.length)} de {sortedOrders.length} órdenes
                        </p>
                        
                        <Pagination
                            total={pages}
                            page={page}
                            onChange={setPage}
                            showControls
                            size="sm"
                        />
                    </div>
                </CardBody>
            </Card>

            {/* Modal de detalles de orden */}
            <Modal isOpen={isDetailOpen} onOpenChange={onDetailOpenChange} size="3xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>
                                <div className="flex items-center gap-2">
                                    <Receipt size={20} />
                                    Detalles de Orden {selectedOrder?.id}
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                {selectedOrder && (
                                    <div className="space-y-6">
                                        {/* Información general */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Card className="border">
                                                <CardHeader className="pb-2">
                                                    <h4 className="font-semibold">Información de la Orden</h4>
                                                </CardHeader>
                                                <CardBody className="pt-0 space-y-2 text-sm">
                                                    <div className="flex justify-between">
                                                        <span className="text-default-600">ID:</span>
                                                        <span className="font-mono font-medium">{selectedOrder.id}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-default-600">Fecha:</span>
                                                        <span>{selectedOrder.date} - {selectedOrder.time}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-default-600">Mesa:</span>
                                                        <span className="font-bold">Mesa {selectedOrder.table}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-default-600">Duración:</span>
                                                        <span>{selectedOrder.duration}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span className="text-default-600">Estado:</span>
                                                        <Chip 
                                                            color={getStatusConfig(selectedOrder.status).color}
                                                            size="sm"
                                                            variant="flat"
                                                        >
                                                            {getStatusConfig(selectedOrder.status).label}
                                                        </Chip>
                                                    </div>
                                                </CardBody>
                                            </Card>
                                            
                                            <Card className="border">
                                                <CardHeader className="pb-2">
                                                    <h4 className="font-semibold">Cliente y Mesero</h4>
                                                </CardHeader>
                                                <CardBody className="pt-0 space-y-3 text-sm">
                                                    <div>
                                                        <p className="font-medium">{selectedOrder.customer.name}</p>
                                                        <p className="text-default-600">{selectedOrder.customer.email}</p>
                                                        <p className="text-default-600">{selectedOrder.customer.phone}</p>
                                                    </div>
                                                    <Divider />
                                                    <div>
                                                        <p className="font-medium">{selectedOrder.waiter.name}</p>
                                                        <p className="text-default-600">Mesero ID: {selectedOrder.waiter.id}</p>
                                                    </div>
                                                </CardBody>
                                            </Card>
                                        </div>

                                        {/* Items de la orden */}
                                        <Card className="border">
                                            <CardHeader>
                                                <h4 className="font-semibold">Productos Ordenados</h4>
                                            </CardHeader>
                                            <CardBody className="pt-0">
                                                <div className="space-y-3">
                                                    {selectedOrder.items.map((item, index) => (
                                                        <div key={index} className="flex justify-between items-center p-3 bg-default-50 rounded-lg">
                                                            <div>
                                                                <p className="font-medium">{item.name}</p>
                                                                <p className="text-sm text-default-600">
                                                                    ${item.price.toFixed(2)} x {item.quantity}
                                                                </p>
                                                            </div>
                                                            <p className="font-bold">
                                                                ${(item.price * item.quantity).toFixed(2)}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                                
                                                <Divider className="my-4" />
                                                
                                                {/* Resumen financiero */}
                                                <div className="space-y-2">
                                                    <div className="flex justify-between">
                                                        <span>Subtotal:</span>
                                                        <span>${selectedOrder.subtotal.toFixed(2)}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span>IVA (16%):</span>
                                                        <span>${selectedOrder.tax.toFixed(2)}</span>
                                                    </div>
                                                    <div className="flex justify-between text-lg font-bold text-success">
                                                        <span>Total:</span>
                                                        <span>${selectedOrder.total.toFixed(2)}</span>
                                                    </div>
                                                    <div className="flex justify-between text-sm text-default-600">
                                                        <span>Método de pago:</span>
                                                        <span>{getPaymentMethodLabel(selectedOrder.payment.method)}</span>
                                                    </div>
                                                </div>
                                                
                                                {selectedOrder.notes && (
                                                    <>
                                                        <Divider className="my-4" />
                                                        <div>
                                                            <p className="font-medium text-sm mb-1">Notas especiales:</p>
                                                            <p className="text-sm text-default-600">{selectedOrder.notes}</p>
                                                        </div>
                                                    </>
                                                )}
                                            </CardBody>
                                        </Card>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cerrar
                                </Button>
                                <Button 
                                    color="primary"
                                    startContent={<Printer size={16} />}
                                >
                                    Reimprimir Ticket
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal de exportación */}
            <Modal isOpen={isExportOpen} onOpenChange={onExportOpenChange}>
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>
                                <div className="flex items-center gap-2">
                                    <Download size={20} />
                                    Exportar Historial
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <Select label="Formato de exportación">
                                        <SelectItem key="excel">Excel (.xlsx)</SelectItem>
                                        <SelectItem key="csv">CSV (.csv)</SelectItem>
                                        <SelectItem key="pdf">PDF (.pdf)</SelectItem>
                                    </Select>
                                    
                                    <Select label="Rango de fechas">
                                        <SelectItem key="current">Filtros actuales ({filteredOrders.length} órdenes)</SelectItem>
                                        <SelectItem key="today">Solo hoy</SelectItem>
                                        <SelectItem key="week">Esta semana</SelectItem>
                                        <SelectItem key="month">Este mes</SelectItem>
                                        <SelectItem key="all">Todas las fechas</SelectItem>
                                    </Select>
                                    
                                    <div className="p-4 bg-primary-50 rounded-lg">
                                        <h4 className="font-semibold mb-2">Información incluida:</h4>
                                        <div className="grid grid-cols-2 gap-2 text-sm">
                                            <div className="flex items-center gap-2">
                                                <Checkbox defaultSelected size="sm" />
                                                <span>Información básica</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Checkbox defaultSelected size="sm" />
                                                <span>Detalles de productos</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Checkbox defaultSelected size="sm" />
                                                <span>Datos del cliente</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Checkbox defaultSelected size="sm" />
                                                <span>Información de pago</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button 
                                    color="success"
                                    startContent={<Download size={16} />}
                                    onPress={onClose}
                                >
                                    Descargar
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal de facturación */}
            <Modal isOpen={isInvoiceOpen} onOpenChange={onInvoiceOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>
                                <div className="flex items-center gap-2">
                                    <FileText size={20} className="text-success" />
                                    Generar Factura - Orden {selectedOrder?.id}
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                {selectedOrder && (
                                    <div className="space-y-6">
                                        {/* Información de la orden para facturar */}
                                        <Card className="bg-success-50 border border-success-200">
                                            <CardBody className="p-4">
                                                <div className="grid grid-cols-2 gap-4 text-sm">
                                                    <div>
                                                        <p className="font-medium">Orden: {selectedOrder.id}</p>
                                                        <p className="text-default-600">Mesa: {selectedOrder.table}</p>
                                                        <p className="text-default-600">{selectedOrder.date} - {selectedOrder.time}</p>
                                                    </div>
                                                    <div>
                                                        <p className="font-medium">Cliente: {selectedOrder.customer.name}</p>
                                                        <p className="text-default-600">{selectedOrder.customer.email}</p>
                                                        <p className="text-default-600">{selectedOrder.customer.phone}</p>
                                                    </div>
                                                </div>
                                            </CardBody>
                                        </Card>

                                        {/* Datos para facturación */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Input
                                                label="RFC del Cliente"
                                                placeholder="XEXX010101000"
                                                variant="bordered"
                                                isRequired
                                            />
                                            <Input
                                                label="Razón Social"
                                                placeholder="Nombre o empresa del cliente"
                                                variant="bordered"
                                                isRequired
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Input
                                                label="Código Postal"
                                                placeholder="00000"
                                                variant="bordered"
                                                isRequired
                                            />
                                            <Select 
                                                label="Régimen Fiscal"
                                                placeholder="Seleccionar régimen"
                                                variant="bordered"
                                                isRequired
                                            >
                                                <SelectItem key="general">Régimen General</SelectItem>
                                                <SelectItem key="simplificado">Régimen Simplificado</SelectItem>
                                                <SelectItem key="incorporacion">Régimen de Incorporación Fiscal</SelectItem>
                                                <SelectItem key="actividades">Actividades Empresariales</SelectItem>
                                            </Select>
                                        </div>

                                        <Input
                                            label="Dirección Fiscal"
                                            placeholder="Calle, número, colonia, ciudad"
                                            variant="bordered"
                                            isRequired
                                        />

                                        <Select 
                                            label="Uso de CFDI"
                                            placeholder="Seleccionar uso"
                                            variant="bordered"
                                            isRequired
                                        >
                                            <SelectItem key="gastos">Gastos en General</SelectItem>
                                            <SelectItem key="deduccion">Deducción de Inversiones</SelectItem>
                                            <SelectItem key="adquisicion">Adquisición de Mercancías</SelectItem>
                                            <SelectItem key="construcciones">Construcciones</SelectItem>
                                        </Select>

                                        {/* Resumen de facturación */}
                                        <Card className="border">
                                            <CardHeader>
                                                <h4 className="font-semibold">Resumen de Facturación</h4>
                                            </CardHeader>
                                            <CardBody className="pt-0">
                                                <div className="space-y-2">
                                                    <div className="flex justify-between">
                                                        <span>Subtotal:</span>
                                                        <span>${selectedOrder.subtotal.toFixed(2)}</span>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <span>IVA (16%):</span>
                                                        <span>${selectedOrder.tax.toFixed(2)}</span>
                                                    </div>
                                                    <Divider />
                                                    <div className="flex justify-between text-lg font-bold text-success">
                                                        <span>Total a Facturar:</span>
                                                        <span>${selectedOrder.total.toFixed(2)}</span>
                                                    </div>
                                                </div>
                                                
                                                <div className="mt-4 p-3 bg-warning-50 rounded-lg">
                                                    <p className="text-sm text-warning-800">
                                                        <strong>Nota:</strong> Una vez generada la factura, no podrá ser modificada. 
                                                        Verifique que todos los datos sean correctos.
                                                    </p>
                                                </div>
                                            </CardBody>
                                        </Card>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button 
                                    color="success"
                                    startContent={<FileText size={16} />}
                                    onPress={() => {
                                        console.log('Generando factura para orden:', selectedOrder?.id);
                                        // Aquí iría la lógica para generar la factura
                                        onClose();
                                    }}
                                >
                                    Generar Factura
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}