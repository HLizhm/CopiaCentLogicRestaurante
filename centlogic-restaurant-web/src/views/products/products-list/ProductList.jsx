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
    Avatar,
    Progress,
    Image
} from "@heroui/react";
import { useState, useMemo } from "react";
import { 
    Search,
    Filter,
    Plus,
    Edit,
    Trash2,
    Eye,
    Utensils,
    Coffee,
    Cookie,
    Pizza,
    Salad,
    IceCream,
    Wine,
    Star,
    Clock,
    DollarSign,
    TrendingUp,
    TrendingDown,
    CheckCircle,
    XCircle,
    AlertTriangle,
    RefreshCw,
    Download,
    Settings,
    Heart,
    Zap,
    Award
} from "lucide-react";

export default function ProductList(){
    const { isOpen: isAddOpen, onOpen: onAddOpen, onOpenChange: onAddOpenChange } = useDisclosure();
    const { isOpen: isEditOpen, onOpen: onEditOpen, onOpenChange: onEditOpenChange } = useDisclosure();
    const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onOpenChange: onDeleteOpenChange } = useDisclosure();
    const { isOpen: isDetailOpen, onOpen: onDetailOpen, onOpenChange: onDetailOpenChange } = useDisclosure();
    
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [statusFilter, setStatusFilter] = useState("all");
    const [priceFilter, setPriceFilter] = useState("all");
    
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        price: "",
        category: "",
        isAvailable: true,
        isPopular: false,
        preparationTime: "",
        ingredients: "",
        allergens: "",
        calories: "",
        image: ""
    });

    // Mock data para productos - Principio 1: Visibilidad del estado del sistema
    const [products, setProducts] = useState([
        {
            id: "PROD-001",
            name: "Tacos al Pastor",
            description: "Tacos tradicionales con carne al pastor, piña, cebolla y cilantro",
            price: 85.00,
            category: "platos-principales",
            categoryDisplay: "Platos Principales",
            isAvailable: true,
            isPopular: true,
            preparationTime: 15,
            ingredients: ["Carne de cerdo", "Tortillas", "Piña", "Cebolla", "Cilantro", "Salsa verde"],
            allergens: ["Gluten"],
            calories: 320,
            image: "/products/tacos-al-pastor.jpg",
            rating: 4.8,
            orders: 156,
            profit: 45.50,
            cost: 39.50,
            status: "active",
            createdAt: "15/03/2024",
            updatedAt: "17/08/2025"
        },
        {
            id: "PROD-002",
            name: "Ensalada César",
            description: "Ensalada fresca con lechuga romana, pollo, crutones y aderezo césar",
            price: 125.00,
            category: "ensaladas",
            categoryDisplay: "Ensaladas",
            isAvailable: true,
            isPopular: false,
            preparationTime: 10,
            ingredients: ["Lechuga romana", "Pollo a la plancha", "Crutones", "Queso parmesano", "Aderezo césar"],
            allergens: ["Lácteos", "Gluten", "Huevo"],
            calories: 280,
            image: "/products/ensalada-cesar.jpg",
            rating: 4.3,
            orders: 89,
            profit: 75.00,
            cost: 50.00,
            status: "active",
            createdAt: "20/01/2024",
            updatedAt: "16/08/2025"
        },
        {
            id: "PROD-003",
            name: "Pizza Margarita",
            description: "Pizza clásica con salsa de tomate, mozzarella fresca y albahaca",
            price: 195.00,
            category: "pizzas",
            categoryDisplay: "Pizzas",
            isAvailable: true,
            isPopular: true,
            preparationTime: 25,
            ingredients: ["Masa de pizza", "Salsa de tomate", "Mozzarella", "Albahaca", "Aceite de oliva"],
            allergens: ["Gluten", "Lácteos"],
            calories: 450,
            image: "/products/pizza-margarita.jpg",
            rating: 4.6,
            orders: 234,
            profit: 110.00,
            cost: 85.00,
            status: "active",
            createdAt: "10/02/2024",
            updatedAt: "17/08/2025"
        },
        {
            id: "PROD-004",
            name: "Café Americano",
            description: "Café negro tradicional preparado con granos 100% arábigos",
            price: 35.00,
            category: "bebidas",
            categoryDisplay: "Bebidas",
            isAvailable: true,
            isPopular: true,
            preparationTime: 5,
            ingredients: ["Café arábigo", "Agua filtrada"],
            allergens: [],
            calories: 5,
            image: "/products/cafe-americano.jpg",
            rating: 4.5,
            orders: 345,
            profit: 28.00,
            cost: 7.00,
            status: "active",
            createdAt: "01/01/2024",
            updatedAt: "17/08/2025"
        },
        {
            id: "PROD-005",
            name: "Brownie con Helado",
            description: "Brownie de chocolate caliente servido con helado de vainilla",
            price: 75.00,
            category: "postres",
            categoryDisplay: "Postres",
            isAvailable: false,
            isPopular: false,
            preparationTime: 8,
            ingredients: ["Brownie de chocolate", "Helado de vainilla", "Salsa de chocolate"],
            allergens: ["Lácteos", "Huevo", "Gluten", "Frutos secos"],
            calories: 520,
            image: "/products/brownie-helado.jpg",
            rating: 4.7,
            orders: 67,
            profit: 45.00,
            cost: 30.00,
            status: "inactive",
            createdAt: "05/04/2024",
            updatedAt: "15/08/2025"
        },
        {
            id: "PROD-006",
            name: "Hamburguesa Clásica",
            description: "Hamburguesa de carne de res con lechuga, tomate, cebolla y papas fritas",
            price: 145.00,
            category: "hamburguesas",
            categoryDisplay: "Hamburguesas",
            isAvailable: true,
            isPopular: true,
            preparationTime: 20,
            ingredients: ["Carne de res", "Pan brioche", "Lechuga", "Tomate", "Cebolla", "Papas fritas"],
            allergens: ["Gluten", "Huevo"],
            calories: 680,
            image: "/products/hamburguesa-clasica.jpg",
            rating: 4.4,
            orders: 198,
            profit: 85.00,
            cost: 60.00,
            status: "active",
            createdAt: "25/02/2024",
            updatedAt: "17/08/2025"
        },
        {
            id: "PROD-007",
            name: "Agua Mineral Natural",
            description: "Agua mineral natural sin gas, 500ml",
            price: 25.00,
            category: "bebidas",
            categoryDisplay: "Bebidas",
            isAvailable: true,
            isPopular: false,
            preparationTime: 1,
            ingredients: ["Agua mineral"],
            allergens: [],
            calories: 0,
            image: "/products/agua-mineral.jpg",
            rating: 4.0,
            orders: 412,
            profit: 20.00,
            cost: 5.00,
            status: "active",
            createdAt: "01/01/2024",
            updatedAt: "16/08/2025"
        },
        {
            id: "PROD-008",
            name: "Sopa de Tortilla",
            description: "Sopa tradicional mexicana con tortilla frita, queso, crema y aguacate",
            price: 65.00,
            category: "sopas",
            categoryDisplay: "Sopas",
            isAvailable: true,
            isPopular: false,
            preparationTime: 12,
            ingredients: ["Caldo de pollo", "Tortillas", "Queso panela", "Crema", "Aguacate", "Chile pasilla"],
            allergens: ["Lácteos", "Gluten"],
            calories: 240,
            image: "/products/sopa-tortilla.jpg",
            rating: 4.2,
            orders: 76,
            profit: 40.00,
            cost: 25.00,
            status: "active",
            createdAt: "18/03/2024",
            updatedAt: "16/08/2025"
        }
    ]);

    // Estadísticas generales - Principio 1: Visibilidad del estado del sistema
    const statistics = useMemo(() => {
        const totalProducts = products.length;
        const activeProducts = products.filter(p => p.isAvailable).length;
        const popularProducts = products.filter(p => p.isPopular).length;
        const averagePrice = products.reduce((sum, p) => sum + p.price, 0) / totalProducts;
        const totalOrders = products.reduce((sum, p) => sum + p.orders, 0);
        const averageRating = products.reduce((sum, p) => sum + p.rating, 0) / totalProducts;
        
        return {
            totalProducts,
            activeProducts,
            popularProducts,
            averagePrice,
            totalOrders,
            averageRating: averageRating.toFixed(1)
        };
    }, [products]);

    // Categorías disponibles
    const categories = [
        { key: "platos-principales", label: "Platos Principales", icon: <Utensils size={16} /> },
        { key: "pizzas", label: "Pizzas", icon: <Pizza size={16} /> },
        { key: "hamburguesas", label: "Hamburguesas", icon: <Cookie size={16} /> },
        { key: "ensaladas", label: "Ensaladas", icon: <Salad size={16} /> },
        { key: "sopas", label: "Sopas", icon: <Coffee size={16} /> },
        { key: "bebidas", label: "Bebidas", icon: <Coffee size={16} /> },
        { key: "postres", label: "Postres", icon: <IceCream size={16} /> }
    ];

    // Filtros aplicados - Principio 3: Control del usuario y libertad
    const filteredProducts = useMemo(() => {
        return products.filter(product => {
            const matchesSearch = searchTerm === "" || 
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.ingredients.some(ing => ing.toLowerCase().includes(searchTerm.toLowerCase()));
            
            const matchesCategory = categoryFilter === "all" || product.category === categoryFilter;
            const matchesStatus = statusFilter === "all" || 
                (statusFilter === "available" && product.isAvailable) ||
                (statusFilter === "unavailable" && !product.isAvailable) ||
                (statusFilter === "popular" && product.isPopular);
            
            const matchesPrice = priceFilter === "all" ||
                (priceFilter === "low" && product.price <= 50) ||
                (priceFilter === "medium" && product.price > 50 && product.price <= 150) ||
                (priceFilter === "high" && product.price > 150);
            
            return matchesSearch && matchesCategory && matchesStatus && matchesPrice;
        });
    }, [products, searchTerm, categoryFilter, statusFilter, priceFilter]);

    // Principio 2: Relación entre el sistema y el mundo real
    const getCategoryIcon = (category) => {
        const categoryObj = categories.find(cat => cat.key === category);
        return categoryObj?.icon || <Utensils size={16} />;
    };

    const getAvailabilityColor = (isAvailable) => isAvailable ? "success" : "danger";
    const getAvailabilityText = (isAvailable) => isAvailable ? "Disponible" : "No Disponible";

    const getPriceRange = (price) => {
        if (price <= 50) return { label: "Económico", color: "success" };
        if (price <= 150) return { label: "Medio", color: "warning" };
        return { label: "Premium", color: "danger" };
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
            name: "",
            description: "",
            price: "",
            category: "",
            isAvailable: true,
            isPopular: false,
            preparationTime: "",
            ingredients: "",
            allergens: "",
            calories: "",
            image: ""
        });
    };

    // CRUD Operations
    const handleAdd = () => {
        const newProduct = {
            id: `PROD-${String(products.length + 1).padStart(3, '0')}`,
            name: formData.name,
            description: formData.description,
            price: parseFloat(formData.price),
            category: formData.category,
            categoryDisplay: categories.find(cat => cat.key === formData.category)?.label || formData.category,
            isAvailable: formData.isAvailable,
            isPopular: formData.isPopular,
            preparationTime: parseInt(formData.preparationTime),
            ingredients: formData.ingredients.split(',').map(ing => ing.trim()),
            allergens: formData.allergens.split(',').map(all => all.trim()).filter(all => all !== ''),
            calories: parseInt(formData.calories),
            image: formData.image || "/products/default.jpg",
            rating: 0,
            orders: 0,
            profit: 0,
            cost: 0,
            status: "active",
            createdAt: new Date().toLocaleDateString('es-MX'),
            updatedAt: new Date().toLocaleDateString('es-MX')
        };
        
        setProducts(prev => [...prev, newProduct]);
        resetForm();
        onAddOpenChange(false);
    };

    const handleEdit = () => {
        setProducts(prev => prev.map(product => 
            product.id === selectedProduct.id 
                ? {
                    ...product,
                    name: formData.name,
                    description: formData.description,
                    price: parseFloat(formData.price),
                    category: formData.category,
                    categoryDisplay: categories.find(cat => cat.key === formData.category)?.label || formData.category,
                    isAvailable: formData.isAvailable,
                    isPopular: formData.isPopular,
                    preparationTime: parseInt(formData.preparationTime),
                    ingredients: formData.ingredients.split(',').map(ing => ing.trim()),
                    allergens: formData.allergens.split(',').map(all => all.trim()).filter(all => all !== ''),
                    calories: parseInt(formData.calories),
                    image: formData.image,
                    updatedAt: new Date().toLocaleDateString('es-MX')
                }
                : product
        ));
        resetForm();
        setSelectedProduct(null);
        onEditOpenChange(false);
    };

    const handleDelete = () => {
        setProducts(prev => prev.filter(product => product.id !== selectedProduct.id));
        setSelectedProduct(null);
        onDeleteOpenChange(false);
    };

    // Handlers para abrir modales
    const handleAddClick = () => {
        resetForm();
        onAddOpen();
    };

    const handleEditClick = (product) => {
        setSelectedProduct(product);
        setFormData({
            name: product.name,
            description: product.description,
            price: product.price.toString(),
            category: product.category,
            isAvailable: product.isAvailable,
            isPopular: product.isPopular,
            preparationTime: product.preparationTime.toString(),
            ingredients: product.ingredients.join(', '),
            allergens: product.allergens.join(', '),
            calories: product.calories.toString(),
            image: product.image
        });
        onEditOpen();
    };

    const handleDeleteClick = (product) => {
        setSelectedProduct(product);
        onDeleteOpen();
    };

    const handleDetailClick = (product) => {
        setSelectedProduct(product);
        onDetailOpen();
    };

    // Función para formatear moneda
    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('es-MX', {
            style: 'currency',
            currency: 'MXN'
        }).format(amount);
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header con información contextual - Principio 1: Visibilidad del estado */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-foreground">Lista de Productos</h1>
                    <p className="text-small text-default-500 mt-1">
                        Gestión completa del menú del restaurante
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button 
                        color="primary" 
                        startContent={<Plus size={16} />}
                        onPress={handleAddClick}
                    >
                        Nuevo Producto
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
                                <p className="text-small text-default-500">Total Productos</p>
                                <p className="text-2xl font-bold text-primary">{statistics.totalProducts}</p>
                            </div>
                            <div className="p-2 bg-primary/10 rounded-lg">
                                <Utensils className="text-primary" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-success">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Disponibles</p>
                                <p className="text-2xl font-bold text-success">{statistics.activeProducts}</p>
                            </div>
                            <div className="p-2 bg-success/10 rounded-lg">
                                <CheckCircle className="text-success" size={24} />
                            </div>
                        </div>
                        <Progress 
                            value={(statistics.activeProducts / statistics.totalProducts) * 100} 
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
                                <p className="text-small text-default-500">Populares</p>
                                <p className="text-2xl font-bold text-warning">{statistics.popularProducts}</p>
                            </div>
                            <div className="p-2 bg-warning/10 rounded-lg">
                                <Star className="text-warning" size={24} />
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card className="border-l-4 border-l-secondary">
                    <CardBody className="p-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-small text-default-500">Precio Promedio</p>
                                <p className="text-2xl font-bold text-secondary">{formatCurrency(statistics.averagePrice)}</p>
                                <p className="text-small text-default-400">★ {statistics.averageRating}</p>
                            </div>
                            <div className="p-2 bg-secondary/10 rounded-lg">
                                <DollarSign className="text-secondary" size={24} />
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
                            placeholder="Buscar por nombre, descripción o ingredientes..."
                            startContent={<Search size={16} />}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="lg:max-w-sm"
                            clearable
                        />
                        
                        <Select
                            placeholder="Filtrar por categoría"
                            selectedKeys={[categoryFilter]}
                            onSelectionChange={(keys) => setCategoryFilter(Array.from(keys)[0])}
                            className="lg:max-w-xs"
                        >
                            <SelectItem key="all">Todas las categorías</SelectItem>
                            {categories.map(cat => (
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
                            <SelectItem key="available" startContent={<CheckCircle size={16} />}>Disponibles</SelectItem>
                            <SelectItem key="unavailable" startContent={<XCircle size={16} />}>No Disponibles</SelectItem>
                            <SelectItem key="popular" startContent={<Star size={16} />}>Populares</SelectItem>
                        </Select>

                        <Select
                            placeholder="Filtrar por precio"
                            selectedKeys={[priceFilter]}
                            onSelectionChange={(keys) => setPriceFilter(Array.from(keys)[0])}
                            className="lg:max-w-xs"
                        >
                            <SelectItem key="all">Todos los precios</SelectItem>
                            <SelectItem key="low">Económico ($0 - $50)</SelectItem>
                            <SelectItem key="medium">Medio ($51 - $150)</SelectItem>
                            <SelectItem key="high">Premium ($151+)</SelectItem>
                        </Select>

                        <div className="flex items-center gap-2 ml-auto">
                            <Chip color="default" variant="flat">
                                {filteredProducts.length} productos
                            </Chip>
                        </div>
                    </div>
                </CardBody>
            </Card>

            {/* Tabla principal - Principio 6: Reconocer en lugar de recordar */}
            <Card>
                <CardBody className="p-0">
                    <Table 
                        aria-label="Tabla de productos del restaurante"
                        classNames={{
                            wrapper: "min-h-[400px]",
                        }}
                    >
                        <TableHeader>
                            <TableColumn>PRODUCTO</TableColumn>
                            <TableColumn>CATEGORÍA</TableColumn>
                            <TableColumn>PRECIO</TableColumn>
                            <TableColumn>TIEMPO</TableColumn>
                            <TableColumn>POPULARIDAD</TableColumn>
                            <TableColumn>ESTADO</TableColumn>
                            <TableColumn>ACCIONES</TableColumn>
                        </TableHeader>
                        <TableBody items={filteredProducts}>
                            {(product) => (
                                <TableRow key={product.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar 
                                                src={product.image} 
                                                name={product.name}
                                                size="sm"
                                                fallback={<Utensils size={16} />}
                                                className="flex-shrink-0"
                                            />
                                            <div className="min-w-0">
                                                <p className="font-medium truncate">{product.name}</p>
                                                <p className="text-small text-default-500 truncate max-w-xs">
                                                    {product.description}
                                                </p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    {product.isPopular && (
                                                        <Chip color="warning" variant="flat" size="sm" startContent={<Star size={12} />}>
                                                            Popular
                                                        </Chip>
                                                    )}
                                                    <span className="text-tiny text-default-400">
                                                        {product.calories} cal
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            {getCategoryIcon(product.category)}
                                            <span className="text-small">{product.categoryDisplay}</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div>
                                            <p className="font-bold text-lg">{formatCurrency(product.price)}</p>
                                            <Chip 
                                                color={getPriceRange(product.price).color} 
                                                variant="flat" 
                                                size="sm"
                                            >
                                                {getPriceRange(product.price).label}
                                            </Chip>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-2">
                                            <Clock size={14} className="text-default-400" />
                                            <span className="text-small">{product.preparationTime} min</span>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="space-y-1">
                                            <div className="flex items-center gap-2">
                                                <Star size={12} className="text-warning" />
                                                <span className="text-small font-medium">{product.rating}</span>
                                            </div>
                                            <div className="text-tiny text-default-400">
                                                {product.orders} pedidos
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Chip 
                                            color={getAvailabilityColor(product.isAvailable)} 
                                            variant="flat" 
                                            size="sm"
                                            startContent={product.isAvailable ? <CheckCircle size={12} /> : <XCircle size={12} />}
                                        >
                                            {getAvailabilityText(product.isAvailable)}
                                        </Chip>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex items-center gap-1">
                                            <Tooltip content="Ver detalle">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    onPress={() => handleDetailClick(product)}
                                                >
                                                    <Eye size={16} />
                                                </Button>
                                            </Tooltip>
                                            <Tooltip content="Editar">
                                                <Button
                                                    isIconOnly
                                                    size="sm"
                                                    variant="light"
                                                    onPress={() => handleEditClick(product)}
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
                                                    onPress={() => handleDeleteClick(product)}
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

            {/* Modal para agregar producto - Principio 7: Flexibilidad y eficiencia de uso */}
            <Modal isOpen={isAddOpen} onOpenChange={onAddOpenChange} size="3xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <Plus size={20} />
                                    <span>Nuevo Producto</span>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Nombre del producto"
                                            placeholder="Ej: Tacos al Pastor"
                                            value={formData.name}
                                            onChange={(e) => handleInputChange('name', e.target.value)}
                                            variant="bordered"
                                            isRequired
                                        />
                                        <Select
                                            label="Categoría"
                                            placeholder="Seleccione una categoría"
                                            selectedKeys={formData.category ? [formData.category] : []}
                                            onSelectionChange={(keys) => handleInputChange('category', Array.from(keys)[0])}
                                            variant="bordered"
                                            isRequired
                                        >
                                            {categories.map(cat => (
                                                <SelectItem key={cat.key} startContent={cat.icon}>
                                                    {cat.label}
                                                </SelectItem>
                                            ))}
                                        </Select>
                                    </div>
                                    
                                    <Textarea
                                        label="Descripción"
                                        placeholder="Descripción detallada del producto..."
                                        value={formData.description}
                                        onChange={(e) => handleInputChange('description', e.target.value)}
                                        variant="bordered"
                                        isRequired
                                    />
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <Input
                                            label="Precio"
                                            placeholder="0.00"
                                            value={formData.price}
                                            onChange={(e) => handleInputChange('price', e.target.value)}
                                            variant="bordered"
                                            type="number"
                                            step="0.01"
                                            startContent={<DollarSign size={16} />}
                                            isRequired
                                        />
                                        <Input
                                            label="Tiempo de preparación (min)"
                                            placeholder="15"
                                            value={formData.preparationTime}
                                            onChange={(e) => handleInputChange('preparationTime', e.target.value)}
                                            variant="bordered"
                                            type="number"
                                            startContent={<Clock size={16} />}
                                        />
                                        <Input
                                            label="Calorías"
                                            placeholder="320"
                                            value={formData.calories}
                                            onChange={(e) => handleInputChange('calories', e.target.value)}
                                            variant="bordered"
                                            type="number"
                                            startContent={<Zap size={16} />}
                                        />
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Textarea
                                            label="Ingredientes (separados por coma)"
                                            placeholder="Carne de cerdo, Tortillas, Piña..."
                                            value={formData.ingredients}
                                            onChange={(e) => handleInputChange('ingredients', e.target.value)}
                                            variant="bordered"
                                        />
                                        <Textarea
                                            label="Alérgenos (separados por coma)"
                                            placeholder="Gluten, Lácteos..."
                                            value={formData.allergens}
                                            onChange={(e) => handleInputChange('allergens', e.target.value)}
                                            variant="bordered"
                                        />
                                    </div>
                                    
                                    <Input
                                        label="URL de imagen"
                                        placeholder="/products/imagen.jpg"
                                        value={formData.image}
                                        onChange={(e) => handleInputChange('image', e.target.value)}
                                        variant="bordered"
                                    />

                                    <div className="flex gap-4">
                                        <Switch
                                            isSelected={formData.isAvailable}
                                            onValueChange={(value) => handleInputChange('isAvailable', value)}
                                        >
                                            Producto disponible
                                        </Switch>
                                        <Switch
                                            isSelected={formData.isPopular}
                                            onValueChange={(value) => handleInputChange('isPopular', value)}
                                        >
                                            Producto popular
                                        </Switch>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="primary" onPress={handleAdd}>
                                    Agregar Producto
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal para editar producto */}
            <Modal isOpen={isEditOpen} onOpenChange={onEditOpenChange} size="3xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-2">
                                    <Edit size={20} />
                                    <span>Editar Producto</span>
                                </div>
                                <p className="text-small text-default-500">
                                    {selectedProduct?.name} - {selectedProduct?.id}
                                </p>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label="Nombre del producto"
                                            placeholder="Ej: Tacos al Pastor"
                                            value={formData.name}
                                            onChange={(e) => handleInputChange('name', e.target.value)}
                                            variant="bordered"
                                            isRequired
                                        />
                                        <Select
                                            label="Categoría"
                                            placeholder="Seleccione una categoría"
                                            selectedKeys={formData.category ? [formData.category] : []}
                                            onSelectionChange={(keys) => handleInputChange('category', Array.from(keys)[0])}
                                            variant="bordered"
                                            isRequired
                                        >
                                            {categories.map(cat => (
                                                <SelectItem key={cat.key} startContent={cat.icon}>
                                                    {cat.label}
                                                </SelectItem>
                                            ))}
                                        </Select>
                                    </div>
                                    
                                    <Textarea
                                        label="Descripción"
                                        placeholder="Descripción detallada del producto..."
                                        value={formData.description}
                                        onChange={(e) => handleInputChange('description', e.target.value)}
                                        variant="bordered"
                                        isRequired
                                    />
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <Input
                                            label="Precio"
                                            placeholder="0.00"
                                            value={formData.price}
                                            onChange={(e) => handleInputChange('price', e.target.value)}
                                            variant="bordered"
                                            type="number"
                                            step="0.01"
                                            startContent={<DollarSign size={16} />}
                                            isRequired
                                        />
                                        <Input
                                            label="Tiempo de preparación (min)"
                                            placeholder="15"
                                            value={formData.preparationTime}
                                            onChange={(e) => handleInputChange('preparationTime', e.target.value)}
                                            variant="bordered"
                                            type="number"
                                            startContent={<Clock size={16} />}
                                        />
                                        <Input
                                            label="Calorías"
                                            placeholder="320"
                                            value={formData.calories}
                                            onChange={(e) => handleInputChange('calories', e.target.value)}
                                            variant="bordered"
                                            type="number"
                                            startContent={<Zap size={16} />}
                                        />
                                    </div>
                                    
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Textarea
                                            label="Ingredientes (separados por coma)"
                                            placeholder="Carne de cerdo, Tortillas, Piña..."
                                            value={formData.ingredients}
                                            onChange={(e) => handleInputChange('ingredients', e.target.value)}
                                            variant="bordered"
                                        />
                                        <Textarea
                                            label="Alérgenos (separados por coma)"
                                            placeholder="Gluten, Lácteos..."
                                            value={formData.allergens}
                                            onChange={(e) => handleInputChange('allergens', e.target.value)}
                                            variant="bordered"
                                        />
                                    </div>
                                    
                                    <Input
                                        label="URL de imagen"
                                        placeholder="/products/imagen.jpg"
                                        value={formData.image}
                                        onChange={(e) => handleInputChange('image', e.target.value)}
                                        variant="bordered"
                                    />

                                    <div className="flex gap-4">
                                        <Switch
                                            isSelected={formData.isAvailable}
                                            onValueChange={(value) => handleInputChange('isAvailable', value)}
                                        >
                                            Producto disponible
                                        </Switch>
                                        <Switch
                                            isSelected={formData.isPopular}
                                            onValueChange={(value) => handleInputChange('isPopular', value)}
                                        >
                                            Producto popular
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
                                <p>¿Está seguro que desea eliminar este producto?</p>
                                <div className="p-3 bg-danger-50 rounded-lg mt-2">
                                    <div className="flex items-center gap-3">
                                        <Avatar 
                                            src={selectedProduct?.image} 
                                            name={selectedProduct?.name}
                                            size="sm"
                                            fallback={<Utensils size={16} />}
                                        />
                                        <div>
                                            <p className="font-medium">{selectedProduct?.name}</p>
                                            <p className="text-small text-default-500">{selectedProduct?.categoryDisplay}</p>
                                            <p className="text-small font-bold">{formatCurrency(selectedProduct?.price || 0)}</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-small text-default-500 mt-2">
                                    Esta acción no se puede deshacer. El producto se eliminará permanentemente del menú.
                                </p>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="default" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="danger" onPress={handleDelete}>
                                    Eliminar Producto
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal de detalle del producto */}
            <Modal isOpen={isDetailOpen} onOpenChange={onDetailOpenChange} size="3xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader className="flex flex-col gap-1">
                                <div className="flex items-center gap-3">
                                    <Avatar 
                                        src={selectedProduct?.image} 
                                        name={selectedProduct?.name}
                                        size="lg"
                                        fallback={<Utensils size={24} />}
                                    />
                                    <div>
                                        <h3 className="text-lg font-semibold">{selectedProduct?.name}</h3>
                                        <p className="text-small text-default-500">
                                            {selectedProduct?.categoryDisplay} • {selectedProduct?.id}
                                        </p>
                                    </div>
                                    <div className="ml-auto">
                                        <Chip 
                                            color={getAvailabilityColor(selectedProduct?.isAvailable)} 
                                            variant="flat"
                                            startContent={selectedProduct?.isAvailable ? <CheckCircle size={12} /> : <XCircle size={12} />}
                                        >
                                            {getAvailabilityText(selectedProduct?.isAvailable)}
                                        </Chip>
                                    </div>
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                {selectedProduct && (
                                    <div className="space-y-6">
                                        {/* Información básica */}
                                        <Card>
                                            <CardBody className="p-4">
                                                <h4 className="font-medium mb-3">Información General</h4>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                    <div>
                                                        <span className="text-small text-default-500">Descripción:</span>
                                                        <p className="font-medium mt-1">{selectedProduct.description}</p>
                                                    </div>
                                                    <div>
                                                        <span className="text-small text-default-500">Precio:</span>
                                                        <p className="font-bold text-lg text-primary mt-1">
                                                            {formatCurrency(selectedProduct.price)}
                                                        </p>
                                                    </div>
                                                    <div>
                                                        <span className="text-small text-default-500">Tiempo de preparación:</span>
                                                        <p className="font-medium mt-1">{selectedProduct.preparationTime} minutos</p>
                                                    </div>
                                                    <div>
                                                        <span className="text-small text-default-500">Calorías:</span>
                                                        <p className="font-medium mt-1">{selectedProduct.calories} cal</p>
                                                    </div>
                                                </div>
                                            </CardBody>
                                        </Card>

                                        {/* Ingredientes */}
                                        <Card>
                                            <CardBody className="p-4">
                                                <h4 className="font-medium mb-3">Ingredientes</h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {selectedProduct.ingredients.map((ingredient, index) => (
                                                        <Chip key={index} color="primary" variant="flat" size="sm">
                                                            {ingredient}
                                                        </Chip>
                                                    ))}
                                                </div>
                                            </CardBody>
                                        </Card>

                                        {/* Alérgenos */}
                                        {selectedProduct.allergens.length > 0 && (
                                            <Card>
                                                <CardBody className="p-4">
                                                    <h4 className="font-medium mb-3 flex items-center gap-2">
                                                        <AlertTriangle size={16} className="text-warning" />
                                                        Alérgenos
                                                    </h4>
                                                    <div className="flex flex-wrap gap-2">
                                                        {selectedProduct.allergens.map((allergen, index) => (
                                                            <Chip key={index} color="warning" variant="flat" size="sm">
                                                                {allergen}
                                                            </Chip>
                                                        ))}
                                                    </div>
                                                </CardBody>
                                            </Card>
                                        )}

                                        {/* Estadísticas */}
                                        <Card>
                                            <CardBody className="p-4">
                                                <h4 className="font-medium mb-3">Estadísticas</h4>
                                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                    <div className="text-center p-3 bg-warning-50 rounded-lg">
                                                        <p className="text-small text-warning-600">Rating</p>
                                                        <p className="text-xl font-bold text-warning flex items-center justify-center gap-1">
                                                            <Star size={16} />
                                                            {selectedProduct.rating}
                                                        </p>
                                                    </div>
                                                    <div className="text-center p-3 bg-success-50 rounded-lg">
                                                        <p className="text-small text-success-600">Pedidos</p>
                                                        <p className="text-xl font-bold text-success">{selectedProduct.orders}</p>
                                                    </div>
                                                    <div className="text-center p-3 bg-primary-50 rounded-lg">
                                                        <p className="text-small text-primary-600">Ganancia</p>
                                                        <p className="text-xl font-bold text-primary">{formatCurrency(selectedProduct.profit)}</p>
                                                    </div>
                                                </div>
                                            </CardBody>
                                        </Card>

                                        {/* Fechas */}
                                        <div className="flex justify-between text-small text-default-500">
                                            <span>Creado: {selectedProduct.createdAt}</span>
                                            <span>Actualizado: {selectedProduct.updatedAt}</span>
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
                                    handleEditClick(selectedProduct);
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
