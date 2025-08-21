import { 
    Card, 
    CardBody, 
    CardHeader, 
    Button, 
    Chip, 
    Badge,
    Input,
    Select,
    SelectItem,
    Avatar,
    Progress,
    Image,
    Divider,
    Tooltip,
    Modal,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    useDisclosure
} from "@heroui/react";
import { useState, useMemo } from "react";
import { 
    Search,
    Filter,
    Plus,
    Edit,
    Trash2,
    Eye,
    Percent,
    Gift,
    Calendar,
    Clock,
    Users,
    TrendingUp,
    Star,
    Tag
} from "lucide-react";

// Datos de ejemplo de promociones (movido fuera del componente)
const promotionsData = [
    {
        id: 1,
        name: "Happy Hour Especial",
        description: "20% de descuento en todas las bebidas alcohólicas de 5 PM a 7 PM",
        discount: 20,
        type: "percentage",
        status: "active",
        startDate: "2025-01-01",
        endDate: "2025-12-31",
        image: "/api/placeholder/300/200",
        validDays: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
        minPurchase: 0,
        maxDiscount: 50,
        usageCount: 245,
        totalUsage: 500,
        category: "Bebidas"
    },
    {
        id: 2,
        name: "Combo Familiar",
        description: "2x1 en platos principales para familias de 4 o más personas",
        discount: 50,
        type: "fixed",
        status: "active",
        startDate: "2025-01-15",
        endDate: "2025-03-15",
        image: "/api/placeholder/300/200",
        validDays: ["Sábado", "Domingo"],
        minPurchase: 100,
        maxDiscount: 200,
        usageCount: 89,
        totalUsage: 150,
        category: "Platos Principales"
    },
    {
        id: 3,
        name: "Postre Gratis",
        description: "Postre gratuito con la compra de cualquier plato principal",
        discount: 100,
        type: "gift",
        status: "paused",
        startDate: "2025-02-01",
        endDate: "2025-02-28",
        image: "/api/placeholder/300/200",
        validDays: ["Lunes", "Martes", "Miércoles"],
        minPurchase: 30,
        maxDiscount: 25,
        usageCount: 156,
        totalUsage: 200,
        category: "Postres"
    },
    {
        id: 4,
        name: "Estudiante VIP",
        description: "15% de descuento para estudiantes con credencial vigente",
        discount: 15,
        type: "percentage",
        status: "expired",
        startDate: "2024-09-01",
        endDate: "2024-12-31",
        image: "/api/placeholder/300/200",
        validDays: ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes"],
        minPurchase: 20,
        maxDiscount: 30,
        usageCount: 340,
        totalUsage: 400,
        category: "General"
    }
];

export default function Promotions() {
    const {isOpen, onOpen, onClose} = useDisclosure();
    const [searchValue, setSearchValue] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [selectedPromotion, setSelectedPromotion] = useState(null);

    // Función para filtrar promociones
    const filteredPromotions = useMemo(() => {
        let filtered = promotionsData;

        if (searchValue) {
            filtered = filtered.filter(promotion =>
                promotion.name.toLowerCase().includes(searchValue.toLowerCase()) ||
                promotion.description.toLowerCase().includes(searchValue.toLowerCase()) ||
                promotion.category.toLowerCase().includes(searchValue.toLowerCase())
            );
        }

        if (statusFilter !== "all") {
            filtered = filtered.filter(promotion => promotion.status === statusFilter);
        }

        return filtered;
    }, [searchValue, statusFilter]);

    // Función para obtener el color del estado
    const getStatusColor = (status) => {
        switch(status) {
            case "active": return "success";
            case "paused": return "warning";
            case "expired": return "danger";
            default: return "default";
        }
    };

    // Función para obtener el texto del estado
    const getStatusText = (status) => {
        switch(status) {
            case "active": return "Activa";
            case "paused": return "Pausada";
            case "expired": return "Expirada";
            default: return "Desconocido";
        }
    };

    // Función para obtener el icono del tipo de descuento
    const getDiscountIcon = (type) => {
        switch(type) {
            case "percentage": return <Percent className="w-4 h-4" />;
            case "fixed": return <Tag className="w-4 h-4" />;
            case "gift": return <Gift className="w-4 h-4" />;
            default: return <Percent className="w-4 h-4" />;
        }
    };

    // Función para formatear la fecha
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    // Función para abrir el modal de detalles
    const handleViewDetails = (promotion) => {
        setSelectedPromotion(promotion);
        onOpen();
    };

    return (
        <div className="w-full p-6 space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-4">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold text-foreground">Promociones</h1>
                        <p className="text-lg text-default-500 mt-1">
                            Gestiona las promociones y ofertas especiales de tu restaurante
                        </p>
                    </div>
                    <Button 
                        color="primary" 
                        startContent={<Plus className="w-4 h-4" />}
                        size="lg"
                        className="font-semibold"
                    >
                        Nueva Promoción
                    </Button>
                </div>

                {/* Filtros */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-between bg-content1 p-4 rounded-large">
                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                        <Input
                            placeholder="Buscar promociones..."
                            startContent={<Search className="w-4 h-4 text-default-400" />}
                            value={searchValue}
                            onChange={(e) => setSearchValue(e.target.value)}
                            className="sm:w-80"
                            variant="bordered"
                        />
                        <Select
                            placeholder="Filtrar por estado"
                            startContent={<Filter className="w-4 h-4 text-default-400" />}
                            selectedKeys={[statusFilter]}
                            onSelectionChange={(keys) => setStatusFilter(Array.from(keys)[0])}
                            className="sm:w-48"
                            variant="bordered"
                        >
                            <SelectItem key="all" value="all">Todos los estados</SelectItem>
                            <SelectItem key="active" value="active">Activas</SelectItem>
                            <SelectItem key="paused" value="paused">Pausadas</SelectItem>
                            <SelectItem key="expired" value="expired">Expiradas</SelectItem>
                        </Select>
                    </div>
                    <div className="flex items-center gap-2 text-small text-default-500">
                        <span>{filteredPromotions.length} promociones encontradas</span>
                    </div>
                </div>
            </div>

            {/* Lista de Promociones */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPromotions.map((promotion) => (
                    <Card key={promotion.id} className="hover:scale-105 transition-transform duration-200">
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start w-full">
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-lg font-semibold text-foreground line-clamp-1">
                                            {promotion.name}
                                        </h3>
                                        <Chip
                                            color={getStatusColor(promotion.status)}
                                            variant="flat"
                                            size="sm"
                                        >
                                            {getStatusText(promotion.status)}
                                        </Chip>
                                    </div>
                                    <Chip variant="bordered" size="sm" className="w-fit">
                                        {promotion.category}
                                    </Chip>
                                </div>
                            </div>
                        </CardHeader>
                        <CardBody className="space-y-4">
                            {/* Imagen de la promoción */}
                            <div className="relative">
                                <Image
                                    src={promotion.image}
                                    alt={promotion.name}
                                    className="w-full h-32 object-cover rounded-medium"
                                />
                                <div className="absolute top-2 right-2 bg-primary/90 text-primary-foreground rounded-full px-2 py-1 text-sm font-semibold flex items-center gap-1">
                                    {getDiscountIcon(promotion.type)}
                                    {promotion.type === "percentage" ? `${promotion.discount}%` : 
                                     promotion.type === "gift" ? "Gratis" : `$${promotion.discount}`}
                                </div>
                            </div>

                            {/* Descripción */}
                            <p className="text-sm text-default-600 line-clamp-2">
                                {promotion.description}
                            </p>

                            {/* Información de fechas */}
                            <div className="flex items-center gap-4 text-xs text-default-500">
                                <div className="flex items-center gap-1">
                                    <Calendar className="w-3 h-3" />
                                    <span>{formatDate(promotion.startDate)} - {formatDate(promotion.endDate)}</span>
                                </div>
                            </div>

                            {/* Progreso de uso */}
                            <div className="space-y-2">
                                <div className="flex justify-between items-center text-xs">
                                    <span className="text-default-500">Uso de la promoción</span>
                                    <span className="font-semibold">{promotion.usageCount}/{promotion.totalUsage}</span>
                                </div>
                                <Progress 
                                    value={(promotion.usageCount / promotion.totalUsage) * 100}
                                    color="primary"
                                    size="sm"
                                />
                            </div>

                            {/* Días válidos */}
                            <div className="flex flex-wrap gap-1">
                                {promotion.validDays.slice(0, 3).map((day) => (
                                    <Chip key={day} size="sm" variant="flat" color="secondary">
                                        {day.substring(0, 3)}
                                    </Chip>
                                ))}
                                {promotion.validDays.length > 3 && (
                                    <Chip size="sm" variant="flat" color="default">
                                        +{promotion.validDays.length - 3}
                                    </Chip>
                                )}
                            </div>

                            <Divider />

                            {/* Acciones */}
                            <div className="flex justify-between items-center">
                                <div className="flex gap-1">
                                    <Tooltip content="Ver detalles">
                                        <Button
                                            isIconOnly
                                            variant="light"
                                            size="sm"
                                            onPress={() => handleViewDetails(promotion)}
                                        >
                                            <Eye className="w-4 h-4" />
                                        </Button>
                                    </Tooltip>
                                    <Tooltip content="Editar">
                                        <Button
                                            isIconOnly
                                            variant="light"
                                            size="sm"
                                            color="primary"
                                        >
                                            <Edit className="w-4 h-4" />
                                        </Button>
                                    </Tooltip>
                                    <Tooltip content="Eliminar">
                                        <Button
                                            isIconOnly
                                            variant="light"
                                            size="sm"
                                            color="danger"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </Tooltip>
                                </div>
                                <div className="flex items-center gap-1 text-xs text-default-500">
                                    <Users className="w-3 h-3" />
                                    <span>{promotion.usageCount} usos</span>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                ))}
            </div>

            {/* Modal de detalles */}
            <Modal 
                isOpen={isOpen} 
                onClose={onClose}
                size="2xl"
                scrollBehavior="inside"
            >
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <h2 className="text-xl font-bold">
                                    {selectedPromotion?.name}
                                </h2>
                                <div className="flex items-center gap-2">
                                    <Chip
                                        color={getStatusColor(selectedPromotion?.status)}
                                        variant="flat"
                                        size="sm"
                                    >
                                        {getStatusText(selectedPromotion?.status)}
                                    </Chip>
                                    <Chip variant="bordered" size="sm">
                                        {selectedPromotion?.category}
                                    </Chip>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                {selectedPromotion && (
                                    <div className="space-y-6">
                                        {/* Imagen */}
                                        <Image
                                            src={selectedPromotion.image}
                                            alt={selectedPromotion.name}
                                            className="w-full h-48 object-cover rounded-large"
                                        />

                                        {/* Descripción */}
                                        <div>
                                            <h3 className="font-semibold mb-2">Descripción</h3>
                                            <p className="text-default-600">
                                                {selectedPromotion.description}
                                            </p>
                                        </div>

                                        {/* Detalles del descuento */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <Card className="p-3">
                                                <div className="flex items-center gap-2">
                                                    {getDiscountIcon(selectedPromotion.type)}
                                                    <div>
                                                        <p className="font-semibold">Descuento</p>
                                                        <p className="text-sm text-default-600">
                                                            {selectedPromotion.type === "percentage" ? `${selectedPromotion.discount}%` : 
                                                             selectedPromotion.type === "gift" ? "Gratis" : `$${selectedPromotion.discount}`}
                                                        </p>
                                                    </div>
                                                </div>
                                            </Card>
                                            <Card className="p-3">
                                                <div className="flex items-center gap-2">
                                                    <TrendingUp className="w-4 h-4" />
                                                    <div>
                                                        <p className="font-semibold">Compra mínima</p>
                                                        <p className="text-sm text-default-600">
                                                            ${selectedPromotion.minPurchase}
                                                        </p>
                                                    </div>
                                                </div>
                                            </Card>
                                        </div>

                                        {/* Período de validez */}
                                        <div>
                                            <h3 className="font-semibold mb-2">Período de validez</h3>
                                            <div className="flex items-center gap-2 text-default-600">
                                                <Calendar className="w-4 h-4" />
                                                <span>
                                                    {formatDate(selectedPromotion.startDate)} - {formatDate(selectedPromotion.endDate)}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Días válidos */}
                                        <div>
                                            <h3 className="font-semibold mb-2">Días válidos</h3>
                                            <div className="flex flex-wrap gap-2">
                                                {selectedPromotion.validDays.map((day) => (
                                                    <Chip key={day} variant="flat" color="secondary">
                                                        {day}
                                                    </Chip>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Estadísticas */}
                                        <div>
                                            <h3 className="font-semibold mb-2">Estadísticas de uso</h3>
                                            <div className="space-y-3">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-default-600">Usos totales</span>
                                                    <span className="font-semibold">
                                                        {selectedPromotion.usageCount}/{selectedPromotion.totalUsage}
                                                    </span>
                                                </div>
                                                <Progress 
                                                    value={(selectedPromotion.usageCount / selectedPromotion.totalUsage) * 100}
                                                    color="primary"
                                                />
                                                <div className="text-sm text-default-500">
                                                    {((selectedPromotion.usageCount / selectedPromotion.totalUsage) * 100).toFixed(1)}% completado
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cerrar
                                </Button>
                                <Button color="primary">
                                    Editar Promoción
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Estado vacío */}
            {filteredPromotions.length === 0 && (
                <Card className="p-8">
                    <CardBody className="text-center">
                        <Gift className="w-16 h-16 text-default-300 mx-auto mb-4" />
                        <h3 className="text-lg font-semibold text-default-500 mb-2">
                            No se encontraron promociones
                        </h3>
                        <p className="text-default-400 mb-4">
                            {searchValue || statusFilter !== "all" 
                                ? "Intenta ajustar tus filtros de búsqueda"
                                : "Comienza creando tu primera promoción"
                            }
                        </p>
                        <Button color="primary" startContent={<Plus className="w-4 h-4" />}>
                            Nueva Promoción
                        </Button>
                    </CardBody>
                </Card>
            )}
        </div>
    );
}