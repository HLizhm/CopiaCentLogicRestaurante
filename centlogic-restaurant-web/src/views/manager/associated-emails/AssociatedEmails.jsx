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
    Mail,
    Send,
    Users,
    Shield,
    CheckCircle,
    XCircle,
    AlertTriangle,
    MoreVertical,
    RefreshCw,
    Download,
    Settings,
    Clock,
    TrendingUp,
    UserCheck,
    MailOpen,
    MailX,
    AtSign,
    Globe,
    Calendar,
    Star
} from "lucide-react";

export default function AssociatedEmails(){
    const { isOpen: isAddOpen, onOpen: onAddOpen, onOpenChange: onAddOpenChange } = useDisclosure();
    const { isOpen: isEditOpen, onOpen: onEditOpen, onOpenChange: onEditOpenChange } = useDisclosure();
    const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onOpenChange: onDeleteOpenChange } = useDisclosure();
    const { isOpen: isDetailOpen, onOpen: onDetailOpen, onOpenChange: onDetailOpenChange } = useDisclosure();
    const { isOpen: isSendOpen, onOpen: onSendOpen, onOpenChange: onSendOpenChange } = useDisclosure();
    
    const [selectedEmail, setSelectedEmail] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [typeFilter, setTypeFilter] = useState("all");
    const [formData, setFormData] = useState({
        email: "",
        name: "",
        type: "",
        department: "",
        isActive: true,
        canReceivePromotions: true,
        canReceiveNotifications: true,
        notes: ""
    });

    // Mock data para correos registrados - Principio 1: Visibilidad del estado del sistema
    const [registeredEmails, setRegisteredEmails] = useState([
        {
            id: "EMAIL-001",
            email: "carlos.mendez@restaurant.com",
            name: "Carlos Mendez",
            type: "employee",
            typeDisplay: "Empleado",
            department: "Servicio",
            role: "Mesero",
            isActive: true,
            canReceivePromotions: false,
            canReceiveNotifications: true,
            avatar: "/avatars/carlos.jpg",
            stats: {
                emailsSent: 45,
                emailsReceived: 89,
                lastActivity: "17/08/25 3:30 PM",
                responseRate: 92,
                subscriptionDate: "15/03/2024"
            },
            notes: "Empleado principal del área de terraza",
            createdAt: "15/03/2024",
            updatedAt: "16/08/25"
        },
        {
            id: "EMAIL-002",
            email: "ana.garcia@restaurant.com", 
            name: "Ana García",
            type: "employee",
            typeDisplay: "Empleado",
            department: "Servicio",
            role: "Mesero",
            isActive: true,
            canReceivePromotions: false,
            canReceiveNotifications: true,
            avatar: "/avatars/ana.jpg",
            stats: {
                emailsSent: 32,
                emailsReceived: 67,
                lastActivity: "17/08/25 2:15 PM",
                responseRate: 88,
                subscriptionDate: "20/01/2024"
            },
            notes: "Especialista en servicio nocturno",
            createdAt: "20/01/2024",
            updatedAt: "17/08/25"
        },
        {
            id: "EMAIL-003",
            email: "sofia.ramirez@restaurant.com",
            name: "Sofia Ramírez",
            type: "admin",
            typeDisplay: "Administrador",
            department: "Administración",
            role: "Gerente General",
            isActive: true,
            canReceivePromotions: true,
            canReceiveNotifications: true,
            avatar: "/avatars/sofia.jpg",
            stats: {
                emailsSent: 156,
                emailsReceived: 234,
                lastActivity: "17/08/25 5:45 PM",
                responseRate: 96,
                subscriptionDate: "01/09/2022"
            },
            notes: "Administrador principal del sistema",
            createdAt: "01/09/2022",
            updatedAt: "17/08/25"
        },
        {
            id: "EMAIL-004",
            email: "marketing@restaurant.com",
            name: "Departamento Marketing",
            type: "department",
            typeDisplay: "Departamento",
            department: "Marketing",
            role: "Email Corporativo",
            isActive: true,
            canReceivePromotions: true,
            canReceiveNotifications: false,
            avatar: null,
            stats: {
                emailsSent: 489,
                emailsReceived: 123,
                lastActivity: "17/08/25 4:20 PM",
                responseRate: 78,
                subscriptionDate: "01/01/2024"
            },
            notes: "Email corporativo para campañas de marketing",
            createdAt: "01/01/2024",
            updatedAt: "15/08/25"
        },
        {
            id: "EMAIL-005",
            email: "cliente.vip@gmail.com",
            name: "Juan Pérez",
            type: "customer",
            typeDisplay: "Cliente",
            department: "Clientes VIP",
            role: "Cliente Frecuente",
            isActive: true,
            canReceivePromotions: true,
            canReceiveNotifications: true,
            avatar: "/avatars/cliente1.jpg",
            stats: {
                emailsSent: 12,
                emailsReceived: 45,
                lastActivity: "16/08/25 7:30 PM",
                responseRate: 85,
                subscriptionDate: "15/06/2024"
            },
            notes: "Cliente VIP con más de 50 visitas",
            createdAt: "15/06/2024",
            updatedAt: "16/08/25"
        },
        {
            id: "EMAIL-006",
            email: "proveedor.principal@empresa.com",
            name: "Distribuidora Los Alimentos S.A.",
            type: "supplier",
            typeDisplay: "Proveedor",
            department: "Proveedores",
            role: "Proveedor Principal",
            isActive: true,
            canReceivePromotions: false,
            canReceiveNotifications: true,
            avatar: null,
            stats: {
                emailsSent: 78,
                emailsReceived: 156,
                lastActivity: "17/08/25 10:15 AM",
                responseRate: 94,
                subscriptionDate: "10/02/2024"
            },
            notes: "Proveedor principal de productos frescos",
            createdAt: "10/02/2024",
            updatedAt: "17/08/25"
        },
        {
            id: "EMAIL-007",
            email: "contabilidad@restaurant.com",
            name: "Departamento Contable",
            type: "department",
            typeDisplay: "Departamento",
            department: "Contabilidad",
            role: "Email Corporativo",
            isActive: false,
            canReceivePromotions: false,
            canReceiveNotifications: true,
            avatar: null,
            stats: {
                emailsSent: 234,
                emailsReceived: 89,
                lastActivity: "10/08/25 2:45 PM",
                responseRate: 91,
                subscriptionDate: "15/01/2024"
            },
            notes: "Temporalmente desactivado por reestructuración",
            createdAt: "15/01/2024",
            updatedAt: "10/08/25"
        }
    ]);

    // Estadísticas generales - Principio 1: Visibilidad del estado del sistema
    const statistics = useMemo(() => {
        const activeEmails = registeredEmails.filter(email => email.isActive);
        const totalSent = registeredEmails.reduce((sum, email) => sum + email.stats.emailsSent, 0);
        const totalReceived = registeredEmails.reduce((sum, email) => sum + email.stats.emailsReceived, 0);
        const avgResponseRate = registeredEmails.reduce((sum, email) => sum + email.stats.responseRate, 0) / registeredEmails.length;
        const promotionSubscribers = registeredEmails.filter(email => email.canReceivePromotions && email.isActive);
        
        return {
            totalEmails: registeredEmails.length,
            activeEmails: activeEmails.length,
            totalSent,
            totalReceived,
            avgResponseRate: avgResponseRate.toFixed(1),
            promotionSubscribers: promotionSubscribers.length
        };
    }, [registeredEmails]);

    // Filtros aplicados - Principio 3: Control del usuario y libertad
    const filteredEmails = useMemo(() => {
        return registeredEmails.filter(email => {
            const matchesSearch = searchTerm === "" || 
                email.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                email.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                email.department.toLowerCase().includes(searchTerm.toLowerCase());
            
            const matchesStatus = statusFilter === "all" || 
                (statusFilter === "active" && email.isActive) ||
                (statusFilter === "inactive" && !email.isActive);
            
            const matchesType = typeFilter === "all" || email.type === typeFilter;
            
            return matchesSearch && matchesStatus && matchesType;
        });
    }, [registeredEmails, searchTerm, statusFilter, typeFilter]);

    // Principio 2: Relación entre el sistema y el mundo real
    const getTypeIcon = (type) => ({
        "employee": <Users size={16} />,
        "admin": <Shield size={16} />,
        "customer": <UserCheck size={16} />,
        "supplier": <Globe size={16} />,
        "department": <Mail size={16} />
    })[type] || <Mail size={16} />;

    const getTypeColor = (type) => ({
        "employee": "primary",
        "admin": "warning",
        "customer": "success", 
        "supplier": "secondary",
        "department": "danger"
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
            email: "",
            name: "",
            type: "",
            department: "",
            isActive: true,
            canReceivePromotions: true,
            canReceiveNotifications: true,
            notes: ""
        });
    };

    // CRUD Operations - Principio 9: Ayudar a reconocer, diagnosticar y recuperarse de errores
    const handleAdd = () => {
        const newEmail = {
            id: `EMAIL-${String(registeredEmails.length + 1).padStart(3, '0')}`,
            email: formData.email,
            name: formData.name,
            type: formData.type,
            typeDisplay: getTypeDisplayName(formData.type),
            department: formData.department,
            role: getRoleByType(formData.type),
            isActive: formData.isActive,
            canReceivePromotions: formData.canReceivePromotions,
            canReceiveNotifications: formData.canReceiveNotifications,
            avatar: null,
            stats: {
                emailsSent: 0,
                emailsReceived: 0,
                lastActivity: "Nunca",
                responseRate: 0,
                subscriptionDate: new Date().toLocaleDateString('es-MX')
            },
            notes: formData.notes,
            createdAt: new Date().toLocaleDateString('es-MX'),
            updatedAt: new Date().toLocaleDateString('es-MX')
        };
        
        setRegisteredEmails(prev => [...prev, newEmail]);
        resetForm();
        onAddOpenChange(false);
    };

    const handleEdit = () => {
        setRegisteredEmails(prev => prev.map(email => 
            email.id === selectedEmail.id 
                ? {
                    ...email,
                    email: formData.email,
                    name: formData.name,
                    type: formData.type,
                    typeDisplay: getTypeDisplayName(formData.type),
                    department: formData.department,
                    isActive: formData.isActive,
                    canReceivePromotions: formData.canReceivePromotions,
                    canReceiveNotifications: formData.canReceiveNotifications,
                    notes: formData.notes,
                    updatedAt: new Date().toLocaleDateString('es-MX')
                }
                : email
        ));
        resetForm();
        setSelectedEmail(null);
        onEditOpenChange(false);
    };

    const handleDelete = () => {
        setRegisteredEmails(prev => prev.filter(email => email.id !== selectedEmail.id));
        setSelectedEmail(null);
        onDeleteOpenChange(false);
    };

    const getTypeDisplayName = (type) => ({
        "employee": "Empleado",
        "admin": "Administrador", 
        "customer": "Cliente",
        "supplier": "Proveedor",
        "department": "Departamento"
    })[type] || type;

    const getRoleByType = (type) => ({
        "employee": "Empleado",
        "admin": "Administrador",
        "customer": "Cliente",
        "supplier": "Proveedor Externo",
        "department": "Email Corporativo"
    })[type] || "Sin especificar";

    // Handlers para abrir modales
    const handleAddClick = () => {
        resetForm();
        onAddOpen();
    };

    const handleEditClick = (email) => {
        setSelectedEmail(email);
        setFormData({
            email: email.email,
            name: email.name,
            type: email.type,
            department: email.department,
            isActive: email.isActive,
            canReceivePromotions: email.canReceivePromotions,
            canReceiveNotifications: email.canReceiveNotifications,
            notes: email.notes
        });
        onEditOpen();
    };

    const handleDeleteClick = (email) => {
        setSelectedEmail(email);
        onDeleteOpen();
    };

    const handleDetailClick = (email) => {
        setSelectedEmail(email);
        onDetailOpen();
    };

    const handleSendClick = (email) => {
        setSelectedEmail(email);
        onSendOpen();
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header con información contextual - Principio 1: Visibilidad del estado */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Correos Asociados</h1>
                    <p className="text-small text-default-500 mt-1">
                        Gestión completa de correos electrónicos registrados
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button 
                        color="primary" 
                        startContent={<Plus size={16} />}
                        onPress={handleAddClick}
                    >
                        Agregar Correo
                    </Button>
                    <Button 
                        color="success" 
                        variant="bordered"
                        startContent={<Send size={16} />}
                        size="sm"
                    >
                        Envío Masivo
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
                                <p className="text-small text-default-500">Total Correos</p>
                                <p className="text-2xl font-bold text-primary">{statistics.totalEmails}</p>
                            </div>
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <Mail className="text-primary" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-success">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Correos Activos</p>
                                <p className="text-2xl font-bold text-success">{statistics.activeEmails}</p>
                            </div>
                            <div className="p-2 bg-success/10 rounded-lg">
                                <MailOpen className="text-success" size={24} />
                            </div>
                        </div>
                        <Progress 
                            value={(statistics.activeEmails / statistics.totalEmails) * 100} 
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
                                <p className="text-small text-default-500">Tasa Respuesta</p>
                                <p className="text-2xl font-bold text-warning">{statistics.avgResponseRate}%</p>
                            </div>
                            <div className="p-2 bg-warning/10 rounded-lg">
                                <TrendingUp className="text-warning" size={24} />
                            </div>
                        </div>
                        <Progress 
                            value={parseFloat(statistics.avgResponseRate)} 
                            color="warning" 
                            className="mt-2"
                            size="sm"
                        />
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Suscripciones</p>
                                <p className="text-2xl font-bold text-secondary">{statistics.promotionSubscribers}</p>
                            </div>
                            <div className="p-2 bg-secondary/10 rounded-lg">
                                <Star className="text-secondary" size={24} />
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
                            placeholder="Buscar por email, nombre o departamento..."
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
                            <SelectItem key="employee" startContent={<Users size={16} />}>Empleados</SelectItem>
                            <SelectItem key="admin" startContent={<Shield size={16} />}>Administradores</SelectItem>
                            <SelectItem key="customer" startContent={<UserCheck size={16} />}>Clientes</SelectItem>
                            <SelectItem key="supplier" startContent={<Globe size={16} />}>Proveedores</SelectItem>
                            <SelectItem key="department" startContent={<Mail size={16} />}>Departamentos</SelectItem>
                        </Select>

                        <div className="flex items-center gap-2 ml-auto">
                            <Chip color="default" variant="flat">
                                {filteredEmails.length} correos
                            </Chip>
                        </div>
                    </div>
                </CardBody>
            </Card>

            {/* Tabla principal - Principio 6: Reconocer en lugar de recordar */}
            <Card>
                <CardBody className="p-0">
                    <Table 
                        aria-label="Tabla de correos electrónicos registrados"
                        classNames={{
                            wrapper: "min-h-[400px]",
                        }}
                    >
                        <TableHeader>
                            <TableColumn>CONTACTO</TableColumn>
                            <TableColumn>EMAIL</TableColumn>
                            <TableColumn>TIPO</TableColumn>
                            <TableColumn>DEPARTAMENTO</TableColumn>
                            <TableColumn>PERMISOS</TableColumn>
                            <TableColumn>ACTIVIDAD</TableColumn>
                            <TableColumn>ESTADO</TableColumn>
                            <TableColumn>ACCIONES</TableColumn>
                        </TableHeader>
                        <TableBody items={filteredEmails}>
                            {(email) => (
                                <TableRow key={email.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar 
                                                src={email.avatar} 
                                                name={email.name}
                                                size="sm"
                                                fallback={<AtSign size={16} />}
                                            />
                                            <div>
                                                <p className="font-medium">{email.name}</p>
                                                <p className="text-small text-default-500">{email.id}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Mail size={14} className="text-default-400" />
                                            <span className="text-small font-medium">{email.email}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Chip 
                                            color={getTypeColor(email.type)} 
                                            variant="flat"
                                            startContent={getTypeIcon(email.type)}
                                            size="sm"
                                        >
                                            {email.typeDisplay}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="text-small font-medium">{email.department}</p>
                                            <p className="text-tiny text-default-400">{email.role}</p>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                {email.canReceivePromotions ? (
                                                    <CheckCircle size={12} className="text-success" />
                                                ) : (
                                                    <XCircle size={12} className="text-danger" />
                                                )}
                                                <span className="text-tiny">Promociones</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {email.canReceiveNotifications ? (
                                                    <CheckCircle size={12} className="text-success" />
                                                ) : (
                                                    <XCircle size={12} className="text-danger" />
                                                )}
                                                <span className="text-tiny">Notificaciones</span>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="space-y-1">
                                            <div className="text-small font-medium">
                                                {email.stats.responseRate}% respuesta
                                            </div>
                                            <div className="text-tiny text-default-400">
                                                {email.stats.emailsSent} enviados
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Chip 
                                            color={getStatusColor(email.isActive)} 
                                            variant="flat" 
                                            size="sm"
                                        >
                                            {getStatusText(email.isActive)}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1">
                                            <Tooltip content="Ver detalle">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    onPress={() => handleDetailClick(email)}
                                                >
                                                    <Eye size={16} />
                                                </Button>
                                            </Tooltip>
                                            <Tooltip content="Enviar email">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    color="success"
                                                    onPress={() => handleSendClick(email)}
                                                    isDisabled={!email.isActive}
                                                >
                                                    <Send size={16} />
                                                </Button>
                                            </Tooltip>
                                            <Tooltip content="Editar">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    onPress={() => handleEditClick(email)}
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
                                                    onPress={() => handleDeleteClick(email)}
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

            {/* Modal para agregar correo - Principio 7: Flexibilidad y eficiencia de uso */}
            <Modal isOpen={isAddOpen} onOpenChange={onAddOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <Plus size={20} />
                                    <span>Agregar Nuevo Correo</span>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Dirección de email"
                                            placeholder="ejemplo@correo.com"
                                            value={formData.email}
                                            onChange={(e) => handleInputChange('email', e.target.value)}
                                            variant="bordered"
                                            type="email"
                                            startContent={<AtSign size={16} />}
                                            isRequired
                                        />
                                        <Input
                                            label="Nombre completo"
                                            placeholder="Nombre del contacto"
                                            value={formData.name}
                                            onChange={(e) => handleInputChange('name', e.target.value)}
                                            variant="bordered"
                                            isRequired
                                        />
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Select
                                            label="Tipo de contacto"
                                            placeholder="Seleccione un tipo"
                                            selectedKeys={formData.type ? [formData.type] : []}
                                            onSelectionChange={(keys) => handleInputChange('type', Array.from(keys)[0])}
                                            variant="bordered"
                                            isRequired
                                        >
                                            <SelectItem key="employee" startContent={<Users size={16} />}>Empleado</SelectItem>
                                            <SelectItem key="admin" startContent={<Shield size={16} />}>Administrador</SelectItem>
                                            <SelectItem key="customer" startContent={<UserCheck size={16} />}>Cliente</SelectItem>
                                            <SelectItem key="supplier" startContent={<Globe size={16} />}>Proveedor</SelectItem>
                                            <SelectItem key="department" startContent={<Mail size={16} />}>Departamento</SelectItem>
                                        </Select>
                                        <Input
                                            label="Departamento"
                                            placeholder="Ej: Servicio, Marketing"
                                            value={formData.department}
                                            onChange={(e) => handleInputChange('department', e.target.value)}
                                            variant="bordered"
                                        />
                                    </div>
                                    
                                    <Textarea
                                        label="Notas adicionales"
                                        placeholder="Información adicional sobre el contacto..."
                                        value={formData.notes}
                                        onChange={(e) => handleInputChange('notes', e.target.value)}
                                        variant="bordered"
                                    />

                                    <div className="flex flex-col gap-4">
                                        <Switch
                                            isSelected={formData.isActive}
                                            onValueChange={(value) => handleInputChange('isActive', value)}
                                        >
                                            Contacto activo
                                        </Switch>
                                        <Switch
                                            isSelected={formData.canReceivePromotions}
                                            onValueChange={(value) => handleInputChange('canReceivePromotions', value)}
                                        >
                                            Puede recibir promociones
                                        </Switch>
                                        <Switch
                                            isSelected={formData.canReceiveNotifications}
                                            onValueChange={(value) => handleInputChange('canReceiveNotifications', value)}
                                        >
                                            Puede recibir notificaciones
                                        </Switch>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="primary" onPress={handleAdd}>
                                    Agregar Correo
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal para editar correo */}
            <Modal isOpen={isEditOpen} onOpenChange={onEditOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <Edit size={20} />
                                    <span>Editar Correo</span>
                                </div>
                                <p className="text-small text-default-500">
                                    {selectedEmail?.name} - {selectedEmail?.id}
                                </p>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Dirección de email"
                                            placeholder="ejemplo@correo.com"
                                            value={formData.email}
                                            onChange={(e) => handleInputChange('email', e.target.value)}
                                            variant="bordered"
                                            type="email"
                                            startContent={<AtSign size={16} />}
                                            isRequired
                                        />
                                        <Input
                                            label="Nombre completo"
                                            placeholder="Nombre del contacto"
                                            value={formData.name}
                                            onChange={(e) => handleInputChange('name', e.target.value)}
                                            variant="bordered"
                                            isRequired
                                        />
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Select
                                            label="Tipo de contacto"
                                            placeholder="Seleccione un tipo"
                                            selectedKeys={formData.type ? [formData.type] : []}
                                            onSelectionChange={(keys) => handleInputChange('type', Array.from(keys)[0])}
                                            variant="bordered"
                                            isRequired
                                        >
                                            <SelectItem key="employee" startContent={<Users size={16} />}>Empleado</SelectItem>
                                            <SelectItem key="admin" startContent={<Shield size={16} />}>Administrador</SelectItem>
                                            <SelectItem key="customer" startContent={<UserCheck size={16} />}>Cliente</SelectItem>
                                            <SelectItem key="supplier" startContent={<Globe size={16} />}>Proveedor</SelectItem>
                                            <SelectItem key="department" startContent={<Mail size={16} />}>Departamento</SelectItem>
                                        </Select>
                                        <Input
                                            label="Departamento"
                                            placeholder="Ej: Servicio, Marketing"
                                            value={formData.department}
                                            onChange={(e) => handleInputChange('department', e.target.value)}
                                            variant="bordered"
                                        />
                                    </div>
                                    
                                    <Textarea
                                        label="Notas adicionales"
                                        placeholder="Información adicional sobre el contacto..."
                                        value={formData.notes}
                                        onChange={(e) => handleInputChange('notes', e.target.value)}
                                        variant="bordered"
                                    />

                                    <div className="flex flex-col gap-4">
                                        <Switch
                                            isSelected={formData.isActive}
                                            onValueChange={(value) => handleInputChange('isActive', value)}
                                        >
                                            Contacto activo
                                        </Switch>
                                        <Switch
                                            isSelected={formData.canReceivePromotions}
                                            onValueChange={(value) => handleInputChange('canReceivePromotions', value)}
                                        >
                                            Puede recibir promociones
                                        </Switch>
                                        <Switch
                                            isSelected={formData.canReceiveNotifications}
                                            onValueChange={(value) => handleInputChange('canReceiveNotifications', value)}
                                        >
                                            Puede recibir notificaciones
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
                                <p>¿Está seguro que desea eliminar este correo?</p>
                                <div className="p-3 bg-danger-50 rounded-lg mt-2">
                                    <div className="flex items-center gap-3">
                                        <Avatar 
                                            src={selectedEmail?.avatar} 
                                            name={selectedEmail?.name}
                                            size="sm"
                                            fallback={<AtSign size={16} />}
                                        />
                                        <div>
                                            <p className="font-medium">{selectedEmail?.name}</p>
                                            <p className="text-small text-default-500">{selectedEmail?.email}</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-small text-default-500 mt-2">
                                    Esta acción no se puede deshacer. Se perderá todo el historial de comunicación.
                                </p>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="default" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="danger" onPress={handleDelete}>
                                    Eliminar Correo
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal de detalle */}
            <Modal isOpen={isDetailOpen} onOpenChange={onDetailOpenChange} size="3xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-3">
                                    <Avatar 
                                        src={selectedEmail?.avatar} 
                                        name={selectedEmail?.name}
                                        size="lg"
                                        fallback={<AtSign size={24} />}
                                    />
                                    <div>
                                        <h3 className="text-lg font-semibold">{selectedEmail?.name}</h3>
                                        <p className="text-small text-default-500">
                                            {selectedEmail?.email}
                                        </p>
                                    </div>
                                    <div className="ml-auto">
                                        <Chip 
                                            color={getStatusColor(selectedEmail?.isActive)} 
                                            variant="flat"
                                        >
                                            {getStatusText(selectedEmail?.isActive)}
                                        </Chip>
                                    </div>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                {selectedEmail && (
                                    <div className="space-y-6">
                                        {/* Información general */}
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <Card>
                                                <CardBody className="p-4">
                                                    <div className="flex items-center gap-3 mb-3">
                                                        <Mail className="text-primary" size={20} />
                                                        <h4 className="font-medium">Información General</h4>
                                                    </div>
                                                    <div className="space-y-3">
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Tipo:</span>
                                                            <Chip color={getTypeColor(selectedEmail.type)} variant="flat" size="sm">
                                                                {selectedEmail.typeDisplay}
                                                            </Chip>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Departamento:</span>
                                                            <span className="text-small font-medium">{selectedEmail.department}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Rol:</span>
                                                            <span className="text-small font-medium">{selectedEmail.role}</span>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Registro:</span>
                                                            <span className="text-small font-medium">{selectedEmail.stats.subscriptionDate}</span>
                                                        </div>
                                                    </div>
                                                </CardBody>
                                            </Card>

                                            <Card>
                                                <CardBody className="p-4">
                                                    <div className="flex items-center gap-3 mb-3">
                                                        <Settings className="text-secondary" size={20} />
                                                        <h4 className="font-medium">Configuración</h4>
                                                    </div>
                                                    <div className="space-y-3">
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Promociones:</span>
                                                            <Chip color={selectedEmail.canReceivePromotions ? "success" : "danger"} variant="flat" size="sm">
                                                                {selectedEmail.canReceivePromotions ? "Habilitado" : "Deshabilitado"}
                                                            </Chip>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Notificaciones:</span>
                                                            <Chip color={selectedEmail.canReceiveNotifications ? "success" : "danger"} variant="flat" size="sm">
                                                                {selectedEmail.canReceiveNotifications ? "Habilitado" : "Deshabilitado"}
                                                            </Chip>
                                                        </div>
                                                        <div className="flex justify-between">
                                                            <span className="text-small text-default-500">Última actividad:</span>
                                                            <span className="text-small font-medium">{selectedEmail.stats.lastActivity}</span>
                                                        </div>
                                                    </div>
                                                </CardBody>
                                            </Card>
                                        </div>

                                        {/* Estadísticas de comunicación */}
                                        <Card>
                                            <CardBody className="p-4">
                                                <div className="flex items-center gap-3 mb-4">
                                                    <TrendingUp className="text-warning" size={20} />
                                                    <h4 className="font-medium">Estadísticas de Comunicación</h4>
                                                </div>
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                    <div className="text-center p-3 bg-primary-50 rounded-lg">
                                                        <p className="text-small text-primary-600">Enviados</p>
                                                        <p className="text-xl font-bold text-primary">{selectedEmail.stats.emailsSent}</p>
                                                    </div>
                                                    <div className="text-center p-3 bg-success-50 rounded-lg">
                                                        <p className="text-small text-success-600">Recibidos</p>
                                                        <p className="text-xl font-bold text-success">{selectedEmail.stats.emailsReceived}</p>
                                                    </div>
                                                    <div className="text-center p-3 bg-warning-50 rounded-lg">
                                                        <p className="text-small text-warning-600">Tasa de Respuesta</p>
                                                        <p className="text-xl font-bold text-warning">{selectedEmail.stats.responseRate}%</p>
                                                    </div>
                                                </div>
                                            </CardBody>
                                        </Card>

                                        {/* Notas */}
                                        {selectedEmail.notes && (
                                            <Card>
                                                <CardBody className="p-4">
                                                    <div className="flex items-center gap-3 mb-3">
                                                        <Settings className="text-secondary" size={20} />
                                                        <h4 className="font-medium">Notas</h4>
                                                    </div>
                                                    <p className="text-default-600">{selectedEmail.notes}</p>
                                                </CardBody>
                                            </Card>
                                        )}

                                        {/* Fechas */}
                                        <div className="flex justify-between text-small text-default-500">
                                            <span>Creado: {selectedEmail.createdAt}</span>
                                            <span>Actualizado: {selectedEmail.updatedAt}</span>
                                        </div>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cerrar
                                </Button>
                                <Button color="success" startContent={<Send size={16} />} onPress={() => {
                                    onClose();
                                    handleSendClick(selectedEmail);
                                }}>
                                    Enviar Email
                                </Button>
                                <Button color="primary" onPress={() => {
                                    onClose();
                                    handleEditClick(selectedEmail);
                                }}>
                                    Editar
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal para enviar email */}
            <Modal isOpen={isSendOpen} onOpenChange={onSendOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <Send size={20} />
                                    <span>Enviar Email</span>
                                </div>
                                <p className="text-small text-default-500">
                                    Para: {selectedEmail?.name} ({selectedEmail?.email})
                                </p>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <Input
                                        label="Asunto"
                                        placeholder="Asunto del correo..."
                                        variant="bordered"
                                        isRequired
                                    />
                                    <Textarea
                                        label="Mensaje"
                                        placeholder="Escriba su mensaje aquí..."
                                        variant="bordered"
                                        minRows={6}
                                        isRequired
                                    />
                                    <div className="flex items-center gap-4">
                                        <Checkbox>
                                            Marcar como importante
                                        </Checkbox>
                                        <Checkbox>
                                            Solicitar confirmación de lectura
                                        </Checkbox>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="primary" startContent={<Send size={16} />} onPress={onClose}>
                                    Enviar
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}
