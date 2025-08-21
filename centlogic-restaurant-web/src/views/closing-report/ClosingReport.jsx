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
    Divider,
    Progress,
    Avatar,
    ButtonGroup
} from "@heroui/react";
import { useState, useMemo } from "react";
import { 
    Calendar,
    Download,
    Printer,
    Share,
    TrendingUp,
    TrendingDown,
    DollarSign,
    CreditCard,
    Banknote,
    Receipt,
    Users,
    Clock,
    BarChart3,
    PieChart,
    FileText,
    Mail,
    RefreshCw,
    AlertCircle,
    CheckCircle,
    Info,
    Target,
    Wallet
} from "lucide-react";

export default function ClosingReport() {
    const { isOpen: isExportOpen, onOpen: onExportOpen, onOpenChange: onExportOpenChange } = useDisclosure();
    const { isOpen: isDetailOpen, onOpen: onDetailOpen, onOpenChange: onDetailOpenChange } = useDisclosure();
    const [selectedPeriod, setSelectedPeriod] = useState("today");
    const [selectedDetail, setSelectedDetail] = useState(null);

    // Mock data mejorada para el reporte
    const reportData = useMemo(() => ({
        period: {
            date: "25 de Julio del 2025",
            cashier: "CAJERO NUMERO 1 ERICK",
            turn: "TURNO 1",
            startTime: "08:00 AM",
            endTime: "04:00 PM",
            duration: "8 horas"
        },
        sales: {
            totalEffective: 2500.00,
            totalCard: 2500.00,
            totalAmex: 2500.00,
            totalCheck: 2500.00,
            grandTotal: 10000.00
        },
        cash: {
            paidInsumos: 2500.00,
            initialCash: 1000.00,
            finalCash: 3000.00
        },
        consumption: {
            food: 555.00,
            beverages: 555.00,
            others: 555.00,
            total: 1665.00
        },
        effective: {
            received: 555.00,
            availableReal: 555.00
        },
        previousPeriod: {
            totalSales: 8500.00,
            cashFlow: 2200.00
        }
    }), []);

    const calculateGrowth = (current, previous) => {
        if (previous === 0) return 0;
        return ((current - previous) / previous * 100).toFixed(1);
    };

    const salesGrowth = calculateGrowth(reportData.sales.grandTotal, reportData.previousPeriod.totalSales);
    const cashGrowth = calculateGrowth(reportData.effective.received, reportData.previousPeriod.cashFlow);

    const paymentMethods = [
        { name: "Efectivo", amount: reportData.sales.totalEffective, percentage: 25, color: "success", icon: <Banknote size={20} /> },
        { name: "Tarjeta", amount: reportData.sales.totalCard, percentage: 25, color: "primary", icon: <CreditCard size={20} /> },
        { name: "American Express", amount: reportData.sales.totalAmex, percentage: 25, color: "secondary", icon: <CreditCard size={20} /> },
        { name: "Cheque", amount: reportData.sales.totalCheck, percentage: 25, color: "warning", icon: <Receipt size={20} /> }
    ];

    const handleExport = (format) => {
        console.log(`Exportando reporte en formato: ${format}`);
        // Lógica de exportación
    };

    const handleViewDetail = (section, data) => {
        setSelectedDetail({ section, data });
        onDetailOpen();
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            {/* Header del reporte */}
            <Card className="mb-6 bg-gradient-to-r from-primary-50 to-secondary-50 border-primary-200">
                <CardHeader className="pb-4">
                    <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 w-full">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary-100 rounded-lg">
                                <BarChart3 size={32} className="text-primary" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-bold text-foreground">Reporte de Corte</h1>
                                <p className="text-default-600 mt-1">Resumen financiero del período seleccionado</p>
                            </div>
                        </div>
                        
                        <div className="flex gap-3">
                            <Select
                                selectedKeys={[selectedPeriod]}
                                onSelectionChange={(keys) => setSelectedPeriod(Array.from(keys)[0])}
                                className="w-48"
                                size="sm"
                                startContent={<Calendar size={16} />}
                            >
                                <SelectItem key="today">Hoy</SelectItem>
                                <SelectItem key="yesterday">Ayer</SelectItem>
                                <SelectItem key="week">Esta semana</SelectItem>
                                <SelectItem key="month">Este mes</SelectItem>
                            </Select>
                            
                            <Button
                                color="primary"
                                variant="bordered"
                                startContent={<RefreshCw size={18} />}
                                size="sm"
                            >
                                Actualizar
                            </Button>
                            
                            <Button
                                color="success"
                                startContent={<Download size={18} />}
                                onPress={onExportOpen}
                                size="sm"
                            >
                                Exportar
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                
                <CardBody className="pt-0">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="flex items-center gap-3">
                            <Calendar size={20} className="text-primary" />
                            <div>
                                <p className="text-sm text-default-600">Fecha</p>
                                <p className="font-semibold">{reportData.period.date}</p>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                            <Users size={20} className="text-secondary" />
                            <div>
                                <p className="text-sm text-default-600">Cajero</p>
                                <p className="font-semibold">{reportData.period.cashier}</p>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                            <Clock size={20} className="text-warning" />
                            <div>
                                <p className="text-sm text-default-600">Turno</p>
                                <p className="font-semibold">{reportData.period.turn}</p>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                            <Target size={20} className="text-success" />
                            <div>
                                <p className="text-sm text-default-600">Duración</p>
                                <p className="font-semibold">{reportData.period.duration}</p>
                            </div>
                        </div>
                    </div>
                </CardBody>
            </Card>

            {/* Resumen de ventas del día */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <Card className="lg:col-span-2">
                    <CardHeader className="flex justify-between items-center">
                        <h2 className="text-xl font-semibold flex items-center gap-2">
                            <DollarSign size={24} className="text-success" />
                            Venta del Día
                        </h2>
                        <Button
                            variant="light"
                            size="sm"
                            onPress={() => handleViewDetail("sales", reportData.sales)}
                        >
                            Ver detalles
                        </Button>
                    </CardHeader>
                    
                    <CardBody className="pt-0">
                        <div className="space-y-4">
                            {paymentMethods.map((method, index) => (
                                <div key={index} className="flex items-center justify-between p-3 bg-default-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className={`p-2 bg-${method.color}-100 rounded-lg`}>
                                            {method.icon}
                                        </div>
                                        <div>
                                            <p className="font-medium">{method.name}</p>
                                            <p className="text-sm text-default-600">{method.percentage}% del total</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-lg">${method.amount.toLocaleString()}</p>
                                        <Progress 
                                            value={method.percentage} 
                                            color={method.color} 
                                            size="sm" 
                                            className="w-20"
                                        />
                                    </div>
                                </div>
                            ))}
                            
                            <Divider />
                            
                            <div className="flex justify-between items-center p-4 bg-success-50 rounded-lg border border-success-200">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-success-100 rounded-lg">
                                        <Target size={24} className="text-success" />
                                    </div>
                                    <div>
                                        <p className="text-lg font-semibold text-success-800">Total General</p>
                                        <div className="flex items-center gap-2">
                                            {salesGrowth >= 0 ? (
                                                <TrendingUp size={16} className="text-success" />
                                            ) : (
                                                <TrendingDown size={16} className="text-danger" />
                                            )}
                                            <span className={`text-sm ${salesGrowth >= 0 ? 'text-success' : 'text-danger'}`}>
                                                {salesGrowth}% vs período anterior
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <p className="text-3xl font-bold text-success">
                                    ${reportData.sales.grandTotal.toLocaleString()}
                                </p>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                {/* Panel de métricas rápidas */}
                <div className="space-y-4">
                    <Card>
                        <CardBody className="p-4">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-2 bg-primary-100 rounded-lg">
                                    <Wallet size={20} className="text-primary" />
                                </div>
                                <div>
                                    <p className="text-sm text-default-600">Efectivo Pagado Insumos</p>
                                    <p className="text-xl font-bold text-primary">
                                        ${reportData.cash.paidInsumos.toLocaleString()}
                                    </p>
                                </div>
                            </div>
                            <Progress 
                                value={75} 
                                color="primary" 
                                size="sm"
                                label="75% del presupuesto"
                                className="mb-2"
                            />
                        </CardBody>
                    </Card>
                    
                    <Card>
                        <CardBody className="p-4">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-2 bg-warning-100 rounded-lg">
                                    <PieChart size={20} className="text-warning" />
                                </div>
                                <div>
                                    <p className="text-sm text-default-600">Consumo del Personal</p>
                                    <p className="text-xl font-bold text-warning">
                                        ${reportData.consumption.total.toLocaleString()}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Info size={14} className="text-default-400" />
                                <span className="text-xs text-default-600">
                                    Desglosado por categorías
                                </span>
                            </div>
                        </CardBody>
                    </Card>
                    
                    <Card>
                        <CardBody className="p-4">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="p-2 bg-success-100 rounded-lg">
                                    <CheckCircle size={20} className="text-success" />
                                </div>
                                <div>
                                    <p className="text-sm text-default-600">Efectivo Disponible</p>
                                    <p className="text-xl font-bold text-success">
                                        ${reportData.effective.availableReal.toLocaleString()}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                {cashGrowth >= 0 ? (
                                    <TrendingUp size={14} className="text-success" />
                                ) : (
                                    <TrendingDown size={14} className="text-danger" />
                                )}
                                <span className={`text-xs ${cashGrowth >= 0 ? 'text-success' : 'text-danger'}`}>
                                    {cashGrowth}% vs período anterior
                                </span>
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </div>

            {/* Detalles adicionales */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Ingreso por consumidor */}
                <Card>
                    <CardHeader>
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <Users size={20} className="text-secondary" />
                            Ingreso por el Consumidor
                        </h3>
                    </CardHeader>
                    
                    <CardBody className="pt-0">
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-3 bg-default-50 rounded-lg">
                                <span className="font-medium">Comida</span>
                                <span className="font-bold">${reportData.consumption.food.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-default-50 rounded-lg">
                                <span className="font-medium">Bebidas</span>
                                <span className="font-bold">${reportData.consumption.beverages.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center p-3 bg-default-50 rounded-lg">
                                <span className="font-medium">Otros</span>
                                <span className="font-bold">${reportData.consumption.others.toLocaleString()}</span>
                            </div>
                            
                            <Divider />
                            
                            <div className="flex justify-between items-center p-4 bg-secondary-50 rounded-lg border border-secondary-200">
                                <span className="text-lg font-semibold text-secondary-800">Total</span>
                                <span className="text-2xl font-bold text-secondary">
                                    ${reportData.consumption.total.toLocaleString()}
                                </span>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                {/* Estado de efectivo */}
                <Card>
                    <CardHeader>
                        <h3 className="text-lg font-semibold flex items-center gap-2">
                            <Banknote size={20} className="text-success" />
                            Estado del Efectivo
                        </h3>
                    </CardHeader>
                    
                    <CardBody className="pt-0">
                        <div className="space-y-4">
                            <div className="p-4 bg-primary-50 rounded-lg border border-primary-200">
                                <div className="flex justify-between items-center">
                                    <span className="text-primary-700 font-medium">Efectivo Recibido</span>
                                    <span className="text-xl font-bold text-primary">
                                        ${reportData.effective.received.toLocaleString()}
                                    </span>
                                </div>
                            </div>
                            
                            <div className="p-4 bg-success-50 rounded-lg border border-success-200">
                                <div className="flex justify-between items-center">
                                    <span className="text-success-700 font-medium">Efectivo Disponible Real</span>
                                    <span className="text-xl font-bold text-success">
                                        ${reportData.effective.availableReal.toLocaleString()}
                                    </span>
                                </div>
                            </div>
                            
                            {/* Indicador de diferencia */}
                            <div className="p-3 bg-default-50 rounded-lg">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm text-default-600">Diferencia</span>
                                    <span className="text-sm font-medium">
                                        ${Math.abs(reportData.effective.received - reportData.effective.availableReal).toLocaleString()}
                                    </span>
                                </div>
                                <div className="mt-2">
                                    {reportData.effective.received === reportData.effective.availableReal ? (
                                        <Chip color="success" size="sm" startContent={<CheckCircle size={14} />}>
                                            Cuadrado
                                        </Chip>
                                    ) : (
                                        <Chip color="warning" size="sm" startContent={<AlertCircle size={14} />}>
                                            Revisar diferencia
                                        </Chip>
                                    )}
                                </div>
                            </div>
                        </div>
                    </CardBody>
                </Card>
            </div>

            {/* Modal de exportación */}
            <Modal isOpen={isExportOpen} onOpenChange={onExportOpenChange}>
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>
                                <div className="flex items-center gap-2">
                                    <Download size={20} />
                                    Exportar Reporte de Corte
                                </div>
                            </ModalHeader>
                            <ModalBody>
                                <div className="space-y-4">
                                    <Select label="Formato de exportación">
                                        <SelectItem key="pdf">PDF (.pdf)</SelectItem>
                                        <SelectItem key="excel">Excel (.xlsx)</SelectItem>
                                        <SelectItem key="csv">CSV (.csv)</SelectItem>
                                    </Select>
                                    
                                    <div className="p-4 bg-primary-50 rounded-lg">
                                        <h4 className="font-semibold mb-2">Información incluida:</h4>
                                        <div className="space-y-2 text-sm">
                                            <div className="flex items-center gap-2">
                                                <CheckCircle size={16} className="text-success" />
                                                <span>Resumen de ventas por método de pago</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <CheckCircle size={16} className="text-success" />
                                                <span>Estado del efectivo y diferencias</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <CheckCircle size={16} className="text-success" />
                                                <span>Consumo del personal por categorías</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <CheckCircle size={16} className="text-success" />
                                                <span>Comparativo con período anterior</span>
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
                                    onPress={() => {
                                        handleExport("pdf");
                                        onClose();
                                    }}
                                >
                                    Descargar
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>

            {/* Modal de detalles */}
            <Modal isOpen={isDetailOpen} onOpenChange={onDetailOpenChange} size="2xl">
                <ModalContent>
                    {(onClose) => (
                        <>
                            <ModalHeader>
                                Detalles - {selectedDetail?.section}
                            </ModalHeader>
                            <ModalBody>
                                {selectedDetail && (
                                    <div className="space-y-4">
                                        <Table aria-label="Detalles del reporte">
                                            <TableHeader>
                                                <TableColumn>CONCEPTO</TableColumn>
                                                <TableColumn>MONTO</TableColumn>
                                                <TableColumn>PORCENTAJE</TableColumn>
                                            </TableHeader>
                                            <TableBody>
                                                {paymentMethods.map((method, index) => (
                                                    <TableRow key={index}>
                                                        <TableCell>{method.name}</TableCell>
                                                        <TableCell>${method.amount.toLocaleString()}</TableCell>
                                                        <TableCell>{method.percentage}%</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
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
                                    Imprimir Detalles
                                </Button>
                            </ModalFooter>
                        </>
                    )}
                </ModalContent>
            </Modal>
        </div>
    );
}