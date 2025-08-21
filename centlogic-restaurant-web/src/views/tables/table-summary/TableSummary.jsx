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
    Divider,
    Input,
    Textarea,
    Select,
    SelectItem,
    ButtonGroup,
    Spacer,
    Avatar
} from "@heroui/react";
import { useState } from "react";
import { 
    ArrowLeft,
    Clock,
    DollarSign,
    Users,
    Plus,
    Minus,
    Edit3,
    Trash2,
    Receipt,
    CreditCard,
    ShoppingCart,
    User,
    MapPin,
    CheckCircle,
    AlertCircle,
    Printer,
    Share,
    Calculator,
    ChefHat,
    Timer,
    FileText
} from "lucide-react";

export default function TableSummary() {
    const { isOpen: isPaymentOpen, onOpen: onPaymentOpen, onOpenChange: onPaymentOpenChange } = useDisclosure();
    const { isOpen: isAddProductOpen, onOpen: onAddProductOpen, onOpenChange: onAddProductOpenChange } = useDisclosure();
    const { isOpen: isDiscountOpen, onOpen: onDiscountOpen, onOpenChange: onDiscountOpenChange } = useDisclosure();
    const [discount, setDiscount] = useState(0);
    const [paymentMethod, setPaymentMethod] = useState("cash");

    // Mock data mejorada
    const tableInfo = {
        number: 1,
        waiter: { id: 12, name: "Carlos Mendez" },
        startTime: "1:25 PM",
        duration: "2:40:15",
        customers: 4,
        section: "A",
        status: "occupied"
    };

    const orders = [
        {
            id: 50,
            time: "1:25 PM",
            date: "27/03/25",
            status: "served", // preparing, ready, served
            items: [
                {
                    id: 1,
                    name: "Frappe Oreo",
                    description: "Sin crema batida y leche deslactosada",
                    quantity: 1,
                    unitPrice: 85.00,
                    total: 85.00,
                    status: "served",
                    notes: "Sin crema batida"
                },
                {
                    id: 2,
                    name: "Torta Especial de Pastor",
                    description: "Sin cebolla",
                    quantity: 2,
                    unitPrice: 120.00,
                    total: 240.00,
                    status: "served",
                    notes: "Sin cebolla"
                },
                {
                    id: 3,
                    name: "Órdenes Tacos de Pastor",
                    description: "Dos órdenes sin cebolla",
                    quantity: 4,
                    unitPrice: 95.00,
                    total: 380.00,
                    status: "served",
                    notes: "Sin cebolla"
                }
            ]
        }
    ];

    const allItems = orders.flatMap(order => 
        order.items.map(item => ({
            ...item,
            orderTime: order.time,
            orderDate: order.date,
            orderId: order.id
        }))
    );

    const subtotal = allItems.reduce((sum, item) => sum + item.total, 0);
    const tax = subtotal * 0.16; // 16% IVA
    const discountAmount = (subtotal * discount) / 100;
    const total = subtotal + tax - discountAmount;

    const getItemStatusConfig = (status) => {
        switch (status) {
            case "preparing":
                return { color: "warning", label: "Preparando", icon: <ChefHat size={14} /> };
            case "ready":
                return { color: "primary", label: "Listo", icon: <CheckCircle size={14} /> };
            case "served":
                return { color: "success", label: "Servido", icon: <CheckCircle size={14} /> };
            default:
                return { color: "default", label: "Pendiente", icon: <Timer size={14} /> };
        }
    };

    const handleQuantityChange = (itemId, newQuantity) => {
        console.log(`Cambiar cantidad del item ${itemId} a ${newQuantity}`);
        // Lógica para actualizar cantidad
    };

    const handleRemoveItem = (itemId) => {
        console.log(`Eliminar item ${itemId}`);
        // Lógica para eliminar item
    };

    const handlePayment = (method) => {
        console.log(`Procesar pago con método: ${method}`);
        // Lógica para procesar pago
    };

    const handlePrintBill = () => {
        console.log("Imprimir cuenta");
        // Lógica para imprimir
    };

    return (
        <div className="p-6 max-w-6xl mx-auto">
            {/* Header con información de mesa */}
            <div className="flex flex-col lg:flex-row gap-6 mb-6">
                {/* Botón regresar y título */}
                <div className="flex items-center gap-4 lg:flex-1">
                    <Button
                        isIconOnly
                        variant="light"
                        size="lg"
                        startContent={<ArrowLeft size={20} />}
                        className="shrink-0"
                    />
                    <div>
                        <h1 className="text-3xl font-bold">Mesa {tableInfo.number}</h1>
                        <p className="text-default-600">Resumen y gestión de cuenta</p>
                    </div>
                </div>

                {/* Información de la mesa */}
                <Card className="lg:w-96">
                    <CardBody className="p-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <User size={16} className="text-primary" />
                                    <span className="font-medium">Mesero {tableInfo.waiter.id}</span>
                                </div>
                                <p className="text-default-600 ml-6">{tableInfo.waiter.name}</p>
                                
                                <div className="flex items-center gap-2">
                                    <Users size={16} className="text-primary" />
                                    <span className="font-medium">{tableInfo.customers} comensales</span>
                                </div>
                                
                                <div className="flex items-center gap-2">
                                    <MapPin size={16} className="text-primary" />
                                    <span className="font-medium">Sección {tableInfo.section}</span>
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <div className="flex items-center gap-2">
                                    <Clock size={16} className="text-success" />
                                    <span className="font-medium">Inicio: {tableInfo.startTime}</span>
                                </div>
                                
                                <div className="flex items-center gap-2">
                                    <Timer size={16} className="text-warning" />
                                    <span className="font-medium">Tiempo: {tableInfo.duration}</span>
                                </div>
                                
                                <Chip 
                                    color="primary" 
                                    variant="flat" 
                                    size="sm"
                                    startContent={<CheckCircle size={14} />}
                                >
                                    Mesa Ocupada
                                </Chip>
                            </div>
                        </div>
                    </CardBody>
                </Card>
            </div>

            {/* Botones de acción principales */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
                <Button
                    color="primary"
                    variant="solid"
                    startContent={<Plus size={18} />}
                    className="h-12"
                    onPress={onAddProductOpen}
                >
                    Agregar Producto
                </Button>
                
                <Button
                    color="warning"
                    variant="solid"
                    startContent={<Calculator size={18} />}
                    className="h-12"
                    onPress={onDiscountOpen}
                >
                    Aplicar Descuento
                </Button>
                
                <Button
                    color="success"
                    variant="solid"
                    startContent={<Receipt size={18} />}
                    className="h-12"
                    onPress={onPaymentOpen}
                >
                    Cerrar Cuenta
                </Button>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Lista de productos - 2/3 del espacio */}
                <div className="xl:col-span-2 space-y-4">
                    <Card>
                        <CardHeader className="pb-3">
                            <div className="flex justify-between items-center w-full">
                                <h2 className="text-xl font-semibold">Productos Ordenados</h2>
                                <Badge content={allItems.length} color="primary">
                                    <ShoppingCart size={20} />
                                </Badge>
                            </div>
                        </CardHeader>
                        
                        <CardBody className="pt-0">
                            <div className="space-y-3">
                                {allItems.map((item) => {
                                    const statusConfig = getItemStatusConfig(item.status);
                                    
                                    return (
                                        <Card key={`${item.orderId}-${item.id}`} className="border">
                                            <CardBody className="p-4">
                                                <div className="flex flex-col lg:flex-row gap-4">
                                                    {/* Información del producto */}
                                                    <div className="flex-1">
                                                        <div className="flex items-start justify-between mb-2">
                                                            <div>
                                                                <h3 className="font-semibold text-lg">{item.name}</h3>
                                                                <p className="text-sm text-default-600 mt-1">
                                                                    {item.description}
                                                                </p>
                                                                {item.notes && (
                                                                    <p className="text-xs text-warning mt-1 flex items-center gap-1">
                                                                        <AlertCircle size={12} />
                                                                        {item.notes}
                                                                    </p>
                                                                )}
                                                            </div>
                                                            
                                                            <Chip
                                                                color={statusConfig.color}
                                                                variant="flat"
                                                                size="sm"
                                                                startContent={statusConfig.icon}
                                                            >
                                                                {statusConfig.label}
                                                            </Chip>
                                                        </div>
                                                        
                                                        <div className="flex items-center gap-4 text-sm text-default-600">
                                                            <span>Pedido: {item.orderDate} - {item.orderTime}</span>
                                                            <span>Orden #{item.orderId}</span>
                                                        </div>
                                                    </div>
                                                    
                                                    {/* Controles de cantidad y precio */}
                                                    <div className="flex flex-col lg:flex-row items-end gap-4">
                                                        {/* Control de cantidad */}
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-sm font-medium">Cantidad:</span>
                                                            <ButtonGroup size="sm" variant="bordered">
                                                                <Button
                                                                    isIconOnly
                                                                    onPress={() => handleQuantityChange(item.id, item.quantity - 1)}
                                                                    isDisabled={item.quantity <= 1}
                                                                >
                                                                    <Minus size={14} />
                                                                </Button>
                                                                <Button isDisabled className="min-w-12">
                                                                    {item.quantity}
                                                                </Button>
                                                                <Button
                                                                    isIconOnly
                                                                    onPress={() => handleQuantityChange(item.id, item.quantity + 1)}
                                                                >
                                                                    <Plus size={14} />
                                                                </Button>
                                                            </ButtonGroup>
                                                        </div>
                                                        
                                                        {/* Precios */}
                                                        <div className="text-right">
                                                            <p className="text-sm text-default-600">
                                                                ${item.unitPrice.toFixed(2)} c/u
                                                            </p>
                                                            <p className="text-lg font-bold text-primary">
                                                                ${item.total.toFixed(2)}
                                                            </p>
                                                        </div>
                                                        
                                                        {/* Botón eliminar */}
                                                        <Button
                                                            isIconOnly
                                                            color="danger"
                                                            variant="light"
                                                            size="sm"
                                                            onPress={() => handleRemoveItem(item.id)}
                                                        >
                                                            <Trash2 size={16} />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </CardBody>
                                        </Card>
                                    );
                                })}
                            </div>
                        </CardBody>
                    </Card>
                </div>

                {/* Resumen de cuenta - 1/3 del espacio */}
                <div className="space-y-4">
                    {/* Resumen financiero */}
                    <Card className="sticky top-6">
                        <CardHeader>
                            <h3 className="text-lg font-semibold flex items-center gap-2">
                                <Calculator size={20} />
                                Resumen de Cuenta
                            </h3>
                        </CardHeader>
                        
                        <CardBody className="pt-0 space-y-4">
                            <div className="space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-default-600">Subtotal:</span>
                                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                                </div>
                                
                                <div className="flex justify-between">
                                    <span className="text-default-600">IVA (16%):</span>
                                    <span className="font-semibold">${tax.toFixed(2)}</span>
                                </div>
                                
                                {discount > 0 && (
                                    <div className="flex justify-between text-success">
                                        <span>Descuento ({discount}%):</span>
                                        <span className="font-semibold">-${discountAmount.toFixed(2)}</span>
                                    </div>
                                )}
                                
                                <Divider />
                                
                                <div className="flex justify-between text-xl font-bold text-primary">
                                    <span>Total:</span>
                                    <span>${total.toFixed(2)}</span>
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <Button
                                    color="success"
                                    variant="solid"
                                    fullWidth
                                    size="lg"
                                    startContent={<CreditCard size={18} />}
                                    onPress={onPaymentOpen}
                                >
                                    Proceder al Pago
                                </Button>
                                
                                <Button
                                    color="primary"
                                    variant="bordered"
                                    fullWidth
                                    startContent={<Printer size={18} />}
                                    onPress={handlePrintBill}
                                >
                                    Imprimir Cuenta
                                </Button>
                                
                                <Button
                                    color="default"
                                    variant="light"
                                    fullWidth
                                    startContent={<Share size={18} />}
                                >
                                    Compartir Cuenta
                                </Button>
                            </div>
                        </CardBody>
                    </Card>
                    
                    {/* Estadísticas adicionales */}
                    <Card>
                        <CardHeader>
                            <h3 className="text-lg font-semibold">Estadísticas</h3>
                        </CardHeader>
                        <CardBody className="pt-0">
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-default-600">Tiempo en mesa:</span>
                                    <span className="font-medium">{tableInfo.duration}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-default-600">Promedio por persona:</span>
                                    <span className="font-medium">${(total / tableInfo.customers).toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-default-600">Items ordenados:</span>
                                    <span className="font-medium">{allItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </div>

            {/* Modal de Pago */}
            <Modal isOpen={isPaymentOpen} onOpenChange={onPaymentOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>
                                <div className="flex items-center gap-2">
                                    <CreditCard size={20} />
                                    Procesar Pago - Mesa {tableInfo.number}
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-6">
                                    {/* Resumen del pago */}
                                    <Card className="bg-primary-50 border border-primary-200">
                                        <CardBody className="p-4">
                                            <div className="flex justify-between items-center">
                                                <span className="text-lg font-semibold">Total a pagar:</span>
                                                <span className="text-2xl font-bold text-primary">
                                                    ${total.toFixed(2)}
                                                </span>
                                            </div>
                                        </CardBody>
                                    </Card>
                                    
                                    {/* Método de pago */}
                                    <Select 
                                        label="Método de pago"
                                        selectedKeys={[paymentMethod]}
                                        onSelectionChange={(keys) => setPaymentMethod(Array.from(keys)[0])}
                                    >
                                        <SelectItem key="cash" startContent={<DollarSign size={16} />}>
                                            Efectivo
                                        </SelectItem>
                                        <SelectItem key="card" startContent={<CreditCard size={16} />}>
                                            Tarjeta
                                        </SelectItem>
                                        <SelectItem key="transfer" startContent={<FileText size={16} />}>
                                            Transferencia
                                        </SelectItem>
                                    </Select>
                                    
                                    {paymentMethod === "cash" && (
                                        <Input
                                            label="Monto recibido"
                                            placeholder="0.00"
                                            startContent={<DollarSign size={16} />}
                                            type="number"
                                        />
                                    )}
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button 
                                    color="success" 
                                    onPress={() => {
                                        handlePayment(paymentMethod);
                                        onClose();
                                    }}
                                    startContent={<CheckCircle size={16} />}
                                >
                                    Confirmar Pago
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal Agregar Producto */}
            <Modal isOpen={isAddProductOpen} onOpenChange={onAddProductOpenChange}>
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>Agregar Producto</ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <Select label="Categoría">
                                        <SelectItem key="bebidas">Bebidas</SelectItem>
                                        <SelectItem key="comida">Comida</SelectItem>
                                        <SelectItem key="postres">Postres</SelectItem>
                                    </Select>
                                    
                                    <Select label="Producto">
                                        <SelectItem key="frappe">Frappe Oreo</SelectItem>
                                        <SelectItem key="tacos">Tacos de Pastor</SelectItem>
                                        <SelectItem key="torta">Torta Especial</SelectItem>
                                    </Select>
                                    
                                    <Input
                                        label="Cantidad"
                                        type="number"
                                        defaultValue="1"
                                        min="1"
                                    />
                                    
                                    <Textarea
                                        label="Notas especiales (opcional)"
                                        placeholder="Ej: Sin cebolla, extra salsa..."
                                    />
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="primary" onPress={onClose}>
                                    Agregar al Pedido
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal Descuento */}
            <Modal isOpen={isDiscountOpen} onOpenChange={onDiscountOpenChange}>
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>Aplicar Descuento</ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <Input
                                        label="Porcentaje de descuento"
                                        type="number"
                                        placeholder="0"
                                        min="0"
                                        max="100"
                                        endContent="%"
                                        value={discount.toString()}
                                        onValueChange={(value) => setDiscount(Number(value) || 0)}
                                    />
                                    
                                    <div className="p-4 bg-warning-50 rounded-lg">
                                        <p className="text-sm">
                                            Descuento aplicado: <strong>${discountAmount.toFixed(2)}</strong>
                                        </p>
                                        <p className="text-sm">
                                            Nuevo total: <strong>${(total - discountAmount).toFixed(2)}</strong>
                                        </p>
                                    </div>
                                </div>
                            </ModalBody>
                            <ModalFooter>
                                <Button color="danger" variant="light" onPress={onClose}>
                                    Cancelar
                                </Button>
                                <Button color="success" onPress={onClose}>
                                    Aplicar Descuento
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}