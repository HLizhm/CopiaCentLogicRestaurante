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
    Tabs,
    Tab,
    Progress,
    Divider,
    Avatar,
    ButtonGroup
} from "@heroui/react";
import { useState, useMemo } from "react";
import { 
    Search,
    Filter,
    Plus,
    Edit,
    Eye,
    Trash2,
    UserPlus,
    Users,
    Crown,
    CreditCard,
    ChefHat,
    Phone,
    Mail,
    MapPin,
    Calendar,
    Clock,
    DollarSign,
    Shield,
    Star,
    AlertTriangle,
    CheckCircle,
    User,
    MoreVertical,
    Download,
    RefreshCw
} from "lucide-react";

export default function Staff() {
    const { isOpen: isDetailOpen, onOpen: onDetailOpen, onOpenChange: onDetailOpenChange } = useDisclosure();
    const { isOpen: isAddOpen, onOpen: onAddOpen, onOpenChange: onAddOpenChange } = useDisclosure();
    const { isOpen: isEditOpen, onOpen: onEditOpen, onOpenChange: onEditOpenChange } = useDisclosure();
    const [selectedStaff, setSelectedStaff] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [roleFilter, setRoleFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedTab, setSelectedTab] = useState("all");
    
    // Mock data para personal - Principio 1: Visibilidad del estado del sistema
    const staffMembers = useMemo(() => [
        {
            id: "EMP-001",
            name: "Carlos Mendez",
            email: "carlos.mendez@restaurant.com",
            phone: "+52 555-0123",
            role: "waiter",
            roleDisplay: "Mesero",
            avatar: "/avatars/carlos.jpg",
            status: "active",
            joinDate: "15/03/2024",
            lastActive: "17/08/25 2:30 PM",
            schedule: { start: "09:00", end: "18:00" },
            performance: {
                ordersServed: 847,
                customerRating: 4.8,
                efficiency: 92
            },
            salary: 8500.00,
            section: "Terraza",
            certifications: ["Servicio al Cliente", "Higiene Alimentaria"]
        },
        {
            id: "EMP-002",
            name: "Ana García",
            email: "ana.garcia@restaurant.com",
            phone: "+52 555-0124",
            role: "waiter",
            roleDisplay: "Mesero",
            avatar: "/avatars/ana.jpg",
            status: "active",
            joinDate: "20/01/2024",
            lastActive: "17/08/25 1:15 PM",
            schedule: { start: "14:00", end: "23:00" },
            performance: {
                ordersServed: 623,
                customerRating: 4.9,
                efficiency: 95
            },
            salary: 8500.00,
            section: "Salón Principal",
            certifications: ["Servicio al Cliente", "Manejo de Conflictos"]
        },
        {
            id: "EMP-003",
            name: "Roberto Silva",
            email: "roberto.silva@restaurant.com",
            phone: "+52 555-0125",
            role: "waiter",
            roleDisplay: "Mesero",
            avatar: "/avatars/roberto.jpg",
            status: "vacation",
            joinDate: "10/06/2023",
            lastActive: "15/08/25 10:30 PM",
            schedule: { start: "18:00", end: "02:00" },
            performance: {
                ordersServed: 1250,
                customerRating: 4.7,
                efficiency: 88
            },
            salary: 9000.00,
            section: "Bar",
            certifications: ["Servicio al Cliente", "Bartender", "Higiene Alimentaria"]
        },
        {
            id: "EMP-004",
            name: "María López",
            email: "maria.lopez@restaurant.com",
            phone: "+52 555-0126",
            role: "cashier",
            roleDisplay: "Cajero",
            avatar: "/avatars/maria.jpg",
            status: "active",
            joinDate: "05/08/2023",
            lastActive: "17/08/25 3:45 PM",
            schedule: { start: "08:00", end: "17:00" },
            performance: {
                transactionsProcessed: 2456,
                accuracy: 99.8,
                speed: 94
            },
            salary: 12000.00,
            section: "Caja Principal",
            certifications: ["Manejo de Efectivo", "POS Systems", "Atención al Cliente"]
        },
        {
            id: "EMP-005",
            name: "Pedro Hernández",
            email: "pedro.hernandez@restaurant.com",
            phone: "+52 555-0127",
            role: "cashier",
            roleDisplay: "Cajero",
            avatar: "/avatars/pedro.jpg",
            status: "active",
            joinDate: "12/02/2024",
            lastActive: "17/08/25 4:20 PM",
            schedule: { start: "15:00", end: "24:00" },
            performance: {
                transactionsProcessed: 1834,
                accuracy: 99.5,
                speed: 91
            },
            salary: 11500.00,
            section: "Caja Express",
            certifications: ["Manejo de Efectivo", "POS Systems"]
        },
        {
            id: "EMP-006",
            name: "Sofia Ramírez",
            email: "sofia.ramirez@restaurant.com",
            phone: "+52 555-0128",
            role: "admin",
            roleDisplay: "Administrador",
            avatar: "/avatars/sofia.jpg",
            status: "active",
            joinDate: "01/09/2022",
            lastActive: "17/08/25 5:00 PM",
            schedule: { start: "07:00", end: "19:00" },
            performance: {
                reportsGenerated: 245,
                projectsCompleted: 18,
                teamSatisfaction: 96
            },
            salary: 25000.00,
            section: "Administración",
            certifications: ["Liderazgo", "Gestión de Restaurantes", "Finanzas", "RH"]
        }
    ], []);

    // Estadísticas por rol - Principio 1: Visibilidad del estado del sistema
    const roleStats = useMemo(() => {
        const waiters = staffMembers.filter(s => s.role === "waiter");
        const cashiers = staffMembers.filter(s => s.role === "cashier");
        const admins = staffMembers.filter(s => s.role === "admin");
        const activeStaff = staffMembers.filter(s => s.status === "active");
        
        return {
            total: staffMembers.length,
            waiters: waiters.length,
            cashiers: cashiers.length,
            admins: admins.length,
            active: activeStaff.length,
            onVacation: staffMembers.filter(s => s.status === "vacation").length,
            avgSalary: (staffMembers.reduce((sum, s) => sum + s.salary, 0) / staffMembers.length).toFixed(0)
        };
    }, [staffMembers]);

    // Filtros aplicados - Principio 3: Control del usuario y libertad
    const filteredStaff = useMemo(() => {
        return staffMembers.filter(staff => {
            const matchesSearch = searchTerm === "" || 
                staff.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                staff.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                staff.section.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesRole = roleFilter === "all" || staff.role === roleFilter;
            const matchesStatus = statusFilter === "all" || staff.status === statusFilter;
            const matchesTab = selectedTab === "all" || staff.role === selectedTab;
            
            return matchesSearch && matchesRole && matchesStatus && matchesTab;
        });
    }, [staffMembers, searchTerm, roleFilter, statusFilter, selectedTab]);

    // Principio 2: Relación entre el sistema y el mundo real
    const getRoleIcon = (role) => ({
        "waiter": <ChefHat size={16} />,
        "cashier": <CreditCard size={16} />,
        "admin": <Crown size={16} />
    })[role];

    const getRoleColor = (role) => ({
        "waiter": "primary",
        "cashier": "success", 
        "admin": "warning"
    })[role];

    const getStatusColor = (status) => ({
        "active": "success",
        "vacation": "warning",
        "inactive": "danger",
        "suspended": "danger"
    })[status];

    const getStatusText = (status) => ({
        "active": "Activo",
        "vacation": "Vacaciones",
        "inactive": "Inactivo",
        "suspended": "Suspendido"
    })[status];

    const handleViewDetail = (staff) => {
        setSelectedStaff(staff);
        onDetailOpen();
    };

    const handleEditStaff = (staff) => {
        setSelectedStaff(staff);
        onEditOpen();
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header con información contextual - Principio 1: Visibilidad del estado */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Gestión de Personal</h1>
                    <p className="text-small text-default-500 mt-1">
                        Administración completa del equipo del restaurante
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button 
                        color="primary" 
                        startContent={<UserPlus size={16} />}
                        onPress={onAddOpen}
                    >
                        Agregar Personal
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
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <Card className="border-l-4 border-l-primary">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Total Personal</p>
                                <p className="text-2xl font-bold text-primary">{roleStats.total}</p>
                            </div>
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <Users className="text-primary" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-success">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Personal Activo</p>
                                <p className="text-2xl font-bold text-success">{roleStats.active}</p>
                            </div>
                            <div className="p-2 bg-success/10 rounded-lg">
                                <CheckCircle className="text-success" size={24} />
                            </div>
                        </div>
                        <Progress 
                            value={(roleStats.active / roleStats.total) * 100} 
                            color="success" 
                            className="mt-2"
                            size="sm"
                        />
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-warning">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Salario Promedio</p>
                                <p className="text-xl font-bold text-warning">${roleStats.avgSalary}</p>
                            </div>
                            <div className="p-2 bg-warning/10 rounded-lg">
                                <DollarSign className="text-warning" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">En Vacaciones</p>
                                <p className="text-2xl font-bold text-secondary">{roleStats.onVacation}</p>
                            </div>
                            <div className="p-2 bg-secondary/10 rounded-lg">
                                <Calendar className="text-secondary" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>
            </div>

            {/* Tabs por rol - Principio 6: Reconocer en lugar de recordar */}
            <Card className="mb-6">
                <CardBody className="p-4">
                    <Tabs 
                        selectedKey={selectedTab} 
                        onSelectionChange={setSelectedTab}
                        color="primary"
                        variant="underlined"
                        classNames={{
                            tabList: "gap-6 w-full relative rounded-none p-0 border-b border-divider",
                            cursor: "w-full bg-primary",
                            tab: "max-w-fit px-0 h-12",
                        }}
                    >
                        <Tab
                            key="all"
                            title={
                                <div className="flex items-center gap-2">
                                    <Users size={16}/>
                                    <span>Todos</span>
                                    <Chip size="sm" variant="flat">{roleStats.total}</Chip>
                                </div>
                            }
                        />
                        <Tab
                            key="waiter"
                            title={
                                <div className="flex items-center gap-2">
                                    <ChefHat size={16}/>
                                    <span>Meseros</span>
                                    <Chip size="sm" variant="flat" color="primary">{roleStats.waiters}</Chip>
                                </div>
                            }
                        />
                        <Tab
                            key="cashier"
                            title={
                                <div className="flex items-center gap-2">
                                    <CreditCard size={16}/>
                                    <span>Cajeros</span>
                                    <Chip size="sm" variant="flat" color="success">{roleStats.cashiers}</Chip>
                                </div>
                            }
                        />
                        <Tab
                            key="admin"
                            title={
                                <div className="flex items-center gap-2">
                                    <Crown size={16}/>
                                    <span>Administradores</span>
                                    <Chip size="sm" variant="flat" color="warning">{roleStats.admins}</Chip>
                                </div>
                            }
                        />
                    </Tabs>
                </CardBody>
            </Card>

            {/* Controles de filtrado - Principio 3: Control del usuario y libertad */}
            <Card className="mb-6">
                <CardBody className="p-4">
                    <div className="flex flex-col lg:flex-row gap-4">
                        <Input
                            placeholder="Buscar por nombre, email o sección..."
                            startContent={<Search size={16} />}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="lg:max-w-xs"
                            clearable
                        />
                        
                        <Select
                            placeholder="Filtrar por rol"
                            startContent={<Filter size={16} />}
                            selectedKeys={[roleFilter]}
                            onSelectionChange={(keys) => setRoleFilter(Array.from(keys)[0])}
                            className="lg:max-w-xs"
                        >
                            <SelectItem key="all">Todos los roles</SelectItem>
                            <SelectItem key="waiter" startContent={<ChefHat size={16} />}>Meseros</SelectItem>
                            <SelectItem key="cashier" startContent={<CreditCard size={16} />}>Cajeros</SelectItem>
                            <SelectItem key="admin" startContent={<Crown size={16} />}>Administradores</SelectItem>
                        </Select>

                        <Select
                            placeholder="Filtrar por estado"
                            selectedKeys={[statusFilter]}
                            onSelectionChange={(keys) => setStatusFilter(Array.from(keys)[0])}
                            className="lg:max-w-xs"
                        >
                            <SelectItem key="all">Todos los estados</SelectItem>
                            <SelectItem key="active">Activos</SelectItem>
                            <SelectItem key="vacation">En vacaciones</SelectItem>
                            <SelectItem key="inactive">Inactivos</SelectItem>
                        </Select>

                        <div className="flex items-center gap-2 ml-auto">
                            <Chip color="default" variant="flat">
                                {filteredStaff.length} empleados
                            </Chip>
                        </div>
                    </div>
                </CardBody>
            </Card>

            {/* Tabla principal - Principio 6: Reconocer en lugar de recordar */}
            <Card>
                <CardBody className="p-0">
                    <Table 
                        aria-label="Tabla de personal del restaurante"
                        classNames={{
                            wrapper: "min-h-[400px]",
                        }}
                    >
                        <TableHeader>
                            <TableColumn>EMPLEADO</TableColumn>
                            <TableColumn>ROL</TableColumn>
                            <TableColumn>SECCIÓN</TableColumn>
                            <TableColumn>CONTACTO</TableColumn>
                            <TableColumn>HORARIO</TableColumn>
                            <TableColumn>ESTADO</TableColumn>
                            <TableColumn>RENDIMIENTO</TableColumn>
                            <TableColumn>ACCIONES</TableColumn>
                        </TableHeader>
                        <TableBody items={filteredStaff}>
                            {(staff) => (
                                <TableRow key={staff.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar 
                                                src={staff.avatar} 
                                                name={staff.name}
                                                size="md"
                                            />
                                            <div>
                                                <p className="font-medium">{staff.name}</p>
                                                <p className="text-small text-default-500">{staff.id}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Chip 
                                            color={getRoleColor(staff.role)} 
                                            variant="flat"
                                            startContent={getRoleIcon(staff.role)}
                                        >
                                            {staff.roleDisplay}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <MapPin size={14} className="text-default-400" />
                                            <span className="text-small">{staff.section}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2 text-small">
                                                <Mail size={12} className="text-default-400" />
                                                <span>{staff.email}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-small">
                                                <Phone size={12} className="text-default-400" />
                                                <span>{staff.phone}</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Clock size={14} className="text-default-400" />
                                            <span className="text-small">
                                                {staff.schedule.start} - {staff.schedule.end}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Chip 
                                            color={getStatusColor(staff.status)} 
                                            variant="flat" 
                                            size="sm"
                                        >
                                            {getStatusText(staff.status)}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <div className="flex items-center gap-1">
                                                <Star size={14} className="text-warning fill-warning" />
                                                <span className="text-small font-medium">
                                                    {staff.role === "waiter" ? staff.performance.customerRating 
                                                     : staff.role === "cashier" ? `${staff.performance.accuracy}%`
                                                     : `${staff.performance.teamSatisfaction}%`}
                                                </span>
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
                                                    onPress={() => handleViewDetail(staff)}
                                                >
                                                    <Eye size={16} />
                                                </Button>
                                            </Tooltip>
                                            <Tooltip content="Editar">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    onPress={() => handleEditStaff(staff)}
                                                >
                                                    <Edit size={16} />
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
                size="3xl"
                scrollBehavior="inside"
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-3">
                                    <Avatar 
                                        src={selectedStaff?.avatar} 
                                        name={selectedStaff?.name}
                                        size="lg"
                                    />
                                    <div>
                                        <h3 className="text-lg font-semibold">{selectedStaff?.name}</h3>
                                        <p className="text-small text-default-500">
                                            {selectedStaff?.roleDisplay} - {selectedStaff?.id}
                                        </p>
                                    </div>
                                    <div className="ml-auto">
                                        <Chip 
                                            color={getStatusColor(selectedStaff?.status)} 
                                            variant="flat"
                                        >
                                            {getStatusText(selectedStaff?.status)}
                                        </Chip>
                                    </div>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                {selectedStaff && (
                                    <div className="space-y-6">
                                        {/* Información personal y contacto */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Card>
                                                <CardBody className="p-4">
                                                    <div className="flex items-center gap-3 mb-3">
                                                        <User className="text-primary" size={20} />
                                                        <h4 className="font-medium">Información Personal</h4>
                                                    </div>
                                                    <div className="space-y-3">
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Email:</span>
                                                            <span className="text-small font-medium">{selectedStaff.email}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Teléfono:</span>
                                                            <span className="text-small font-medium">{selectedStaff.phone}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Ingreso:</span>
                                                            <span className="text-small font-medium">{selectedStaff.joinDate}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Última actividad:</span>
                                                            <span className="text-small font-medium">{selectedStaff.lastActive}</span>
                                                        </div>
                                                    </div>
                                                </CardBody>
                                            </Card>

                                            <Card>
                                                <CardBody className="p-4">
                                                    <div className="flex items-center gap-3 mb-3">
                                                        <MapPin className="text-secondary" size={20} />
                                                        <h4 className="font-medium">Información Laboral</h4>
                                                    </div>
                                                    <div className="space-y-3">
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Sección:</span>
                                                            <span className="text-small font-medium">{selectedStaff.section}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Horario:</span>
                                                            <span className="text-small font-medium">
                                                                {selectedStaff.schedule.start} - {selectedStaff.schedule.end}
                                                            </span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Salario:</span>
                                                            <span className="text-small font-bold text-success">
                                                                ${selectedStaff.salary.toFixed(2)}
                                                            </span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Rol:</span>
                                                            <Chip 
                                                                color={getRoleColor(selectedStaff.role)} 
                                                                variant="flat" 
                                                                size="sm"
                                                                startContent={getRoleIcon(selectedStaff.role)}
                                                            >
                                                                {selectedStaff.roleDisplay}
                                                            </Chip>
                                                        </div>
                                                    </div>
                                                </CardBody>
                                            </Card>
                                        </div>

                                        {/* Rendimiento */}
                                        <Card>
                                            <CardBody className="p-4">
                                                <div className="flex items-center gap-3 mb-4">
                                                    <Star className="text-warning" size={20} />
                                                    <h4 className="font-medium">Rendimiento</h4>
                                                </div>
                                                {selectedStaff.role === "waiter" && (
                                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                        <div className="text-center p-3 bg-primary-50 rounded-lg">
                                                            <p className="text-small text-primary-600">Órdenes Atendidas</p>
                                                            <p className="text-xl font-bold text-primary">{selectedStaff.performance.ordersServed}</p>
                                                        </div>
                                                        <div className="text-center p-3 bg-warning-50 rounded-lg">
                                                            <p className="text-small text-warning-600">Calificación</p>
                                                            <p className="text-xl font-bold text-warning">{selectedStaff.performance.customerRating}/5</p>
                                                        </div>
                                                        <div className="text-center p-3 bg-success-50 rounded-lg">
                                                            <p className="text-small text-success-600">Eficiencia</p>
                                                            <p className="text-xl font-bold text-success">{selectedStaff.performance.efficiency}%</p>
                                                        </div>
                                                    </div>
                                                )}
                                                {selectedStaff.role === "cashier" && (
                                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                        <div className="text-center p-3 bg-primary-50 rounded-lg">
                                                            <p className="text-small text-primary-600">Transacciones</p>
                                                            <p className="text-xl font-bold text-primary">{selectedStaff.performance.transactionsProcessed}</p>
                                                        </div>
                                                        <div className="text-center p-3 bg-success-50 rounded-lg">
                                                            <p className="text-small text-success-600">Precisión</p>
                                                            <p className="text-xl font-bold text-success">{selectedStaff.performance.accuracy}%</p>
                                                        </div>
                                                        <div className="text-center p-3 bg-secondary-50 rounded-lg">
                                                            <p className="text-small text-secondary-600">Velocidad</p>
                                                            <p className="text-xl font-bold text-secondary">{selectedStaff.performance.speed}%</p>
                                                        </div>
                                                    </div>
                                                )}
                                                {selectedStaff.role === "admin" && (
                                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                        <div className="text-center p-3 bg-primary-50 rounded-lg">
                                                            <p className="text-small text-primary-600">Reportes</p>
                                                            <p className="text-xl font-bold text-primary">{selectedStaff.performance.reportsGenerated}</p>
                                                        </div>
                                                        <div className="text-center p-3 bg-warning-50 rounded-lg">
                                                            <p className="text-small text-warning-600">Proyectos</p>
                                                            <p className="text-xl font-bold text-warning">{selectedStaff.performance.projectsCompleted}</p>
                                                        </div>
                                                        <div className="text-center p-3 bg-success-50 rounded-lg">
                                                            <p className="text-small text-success-600">Satisfacción</p>
                                                            <p className="text-xl font-bold text-success">{selectedStaff.performance.teamSatisfaction}%</p>
                                                        </div>
                                                    </div>
                                                )}
                                            </CardBody>
                                        </Card>

                                        {/* Certificaciones */}
                                        <Card>
                                            <CardBody className="p-4">
                                                <div className="flex items-center gap-3 mb-4">
                                                    <Shield className="text-success" size={20} />
                                                    <h4 className="font-medium">Certificaciones</h4>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {selectedStaff.certifications.map((cert, index) => (
                                                        <Chip 
                                                            key={index}
                                                            color="success" 
                                                            variant="flat" 
                                                            size="sm"
                                                        >
                                                            {cert}
                                                        </Chip>
                                                    ))}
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
                                <Button color="primary" onPress={() => {
                                    onClose();
                                    handleEditStaff(selectedStaff);
                                }}>
                                    Editar Empleado
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal para agregar personal - Principio 7: Flexibilidad y eficiencia */}
            <Modal isOpen={isAddOpen} onOpenChange={onAddOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <UserPlus size={20} />
                                    <span>Agregar Nuevo Empleado</span>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Nombre completo"
                                            placeholder="Ingrese el nombre"
                                            variant="bordered"
                                        />
                                        <Input
                                            label="Email"
                                            placeholder="email@restaurant.com"
                                            variant="bordered"
                                            type="email"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Teléfono"
                                            placeholder="+52 555-0000"
                                            variant="bordered"
                                        />
                                        <Select
                                            label="Rol"
                                            placeholder="Seleccione un rol"
                                            variant="bordered"
                                        >
                                            <SelectItem key="waiter" startContent={<ChefHat size={16} />}>
                                                Mesero
                                            </SelectItem>
                                            <SelectItem key="cashier" startContent={<CreditCard size={16} />}>
                                                Cajero
                                            </SelectItem>
                                            <SelectItem key="admin" startContent={<Crown size={16} />}>
                                                Administrador
                                            </SelectItem>
                                        </Select>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Sección"
                                            placeholder="Ej: Terraza, Salón Principal"
                                            variant="bordered"
                                        />
                                        <Input
                                            label="Salario"
                                            placeholder="0.00"
                                            variant="bordered"
                                            type="number"
                                            startContent="$"
                                        />
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Horario inicio"
                                            placeholder="09:00"
                                            variant="bordered"
                                            type="time"
                                        />
                                        <Input
                                            label="Horario fin"
                                            placeholder="18:00"
                                            variant="bordered"
                                            type="time"
                                        />
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="primary" onPress={onClose}>
                                    Agregar Empleado
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal de edición - Principio 9: Ayudar a reconocer y recuperarse de errores */}
            <Modal isOpen={isEditOpen} onOpenChange={onEditOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <Edit size={20} />
                                    <span>Editar Empleado</span>
                                </div>
                                <p className="text-small text-default-500">
                                    {selectedStaff?.name} - {selectedStaff?.id}
                                </p>
                            </ModalHeader>
                            <ModalBody>
                                {selectedStaff && (
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Input
                                                label="Nombre completo"
                                                defaultValue={selectedStaff.name}
                                                variant="bordered"
                                            />
                                            <Input
                                                label="Email"
                                                defaultValue={selectedStaff.email}
                                                variant="bordered"
                                                type="email"
                                            />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Input
                                                label="Teléfono"
                                                defaultValue={selectedStaff.phone}
                                                variant="bordered"
                                            />
                                            <Select
                                                label="Estado"
                                                selectedKeys={[selectedStaff.status]}
                                                variant="bordered"
                                            >
                                                <SelectItem key="active">Activo</SelectItem>
                                                <SelectItem key="vacation">En vacaciones</SelectItem>
                                                <SelectItem key="inactive">Inactivo</SelectItem>
                                                <SelectItem key="suspended">Suspendido</SelectItem>
                                            </Select>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Input
                                                label="Sección"
                                                defaultValue={selectedStaff.section}
                                                variant="bordered"
                                            />
                                            <Input
                                                label="Salario"
                                                defaultValue={selectedStaff.salary.toString()}
                                                variant="bordered"
                                                type="number"
                                                startContent="$"
                                            />
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Input
                                                label="Horario inicio"
                                                defaultValue={selectedStaff.schedule.start}
                                                variant="bordered"
                                                type="time"
                                            />
                                            <Input
                                                label="Horario fin"
                                                defaultValue={selectedStaff.schedule.end}
                                                variant="bordered"
                                                type="time"
                                            />
                                        </div>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="primary" onPress={onClose}>
                                    Guardar Cambios
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}