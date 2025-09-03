import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Select,
  SelectItem,
  Chip,
  Badge,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Spinner,
  Divider,
  Progress
} from "@heroui/react";
import {
  RefreshCw,
  Eye,
  Edit,
  Clock,
  Users,
  ChefHat,
  CheckCircle,
  XCircle,
  AlertCircle,
  Filter
} from "lucide-react";
import { useOrder } from "../../contexts/orderContext.jsx";
import { useAuth } from "../../contexts/authContext.jsx";

export default function ActiveOrders() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    activeOrders,
    loading,
    error,
    loadActiveOrders,
    updateOrderStatus,
    clearError,
    utils
  } = useOrder();

  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [statusFilter, setStatusFilter] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);

  // Auto-refresh cada 30 segundos
  useEffect(() => {
    loadActiveOrders();
    const interval = setInterval(loadActiveOrders, 30000);
    return () => clearInterval(interval);
  }, [loadActiveOrders]);

  // Filtrar pedidos por estado
  const filteredOrders = activeOrders.filter(order => {
    if (!statusFilter) return true;
    return order.status === statusFilter;
  });

  // Ver detalles del pedido
  const viewOrderDetails = (order) => {
    setSelectedOrder(order);
    onOpen();
  };

  // Actualizar estado del pedido
  const handleStatusUpdate = async (orderId, newStatus) => {
    setIsUpdating(true);
    try {
      await updateOrderStatus(orderId, newStatus);
    } catch (error) {
      console.error('Error al actualizar estado:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  // Calcular progreso del pedido
  const getOrderProgress = (status) => {
    const statusMap = {
      pendiente: 25,
      preparando: 50,
      listo: 75,
      servido: 100,
      cancelado: 0
    };
    return statusMap[status] || 0;
  };

  // Determinar acciones disponibles según el rol
  const getAvailableActions = (order) => {
    const actions = [];
    
    if (user?.role === 'gerente') {
      // Los gerentes pueden cambiar cualquier estado
      if (order.status === 'pendiente') {
        actions.push({ status: 'preparando', label: 'Iniciar preparación', color: 'primary' });
        actions.push({ status: 'cancelado', label: 'Cancelar', color: 'danger' });
      }
      if (order.status === 'preparando') {
        actions.push({ status: 'listo', label: 'Marcar como listo', color: 'success' });
        actions.push({ status: 'cancelado', label: 'Cancelar', color: 'danger' });
      }
      if (order.status === 'listo') {
        actions.push({ status: 'servido', label: 'Marcar como servido', color: 'default' });
      }
    } else if (user?.role === 'cocinero') {
      // Los cocineros solo pueden cambiar estados de preparación
      if (order.status === 'pendiente') {
        actions.push({ status: 'preparando', label: 'Iniciar preparación', color: 'primary' });
      }
      if (order.status === 'preparando') {
        actions.push({ status: 'listo', label: 'Marcar como listo', color: 'success' });
      }
    } else if (user?.role === 'mesero') {
      // Los meseros pueden marcar como servido
      if (order.status === 'listo') {
        actions.push({ status: 'servido', label: 'Marcar como servido', color: 'default' });
      }
    }
    
    return actions;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Pedidos Activos</h1>
          <p className="text-gray-600 mt-1">
            Gestiona los pedidos en proceso ({filteredOrders.length} activos)
          </p>
        </div>
        
        <div className="flex gap-3">
          <Button
            variant="bordered"
            startContent={<RefreshCw size={20} />}
            onPress={loadActiveOrders}
            isLoading={loading}
          >
            Actualizar
          </Button>
          
          <Button
            color="primary"
            startContent={<ChefHat size={20} />}
            onPress={() => navigate('/order-taking')}
            className="bg-green-500 hover:bg-green-600"
          >
            Nuevo Pedido
          </Button>
        </div>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Filter size={20} />
            <span className="font-semibold">Filtros</span>
          </div>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Select
              placeholder="Todos los estados"
              selectedKeys={statusFilter ? [statusFilter] : []}
              onSelectionChange={(keys) => {
                const status = Array.from(keys)[0] || '';
                setStatusFilter(status);
              }}
              variant="bordered"
            >
              {utils.getStatusOptions().map((option) => (
                <SelectItem 
                  key={option.key}
                  startContent={utils.getStatusIcon(option.key)}
                >
                  {option.label}
                </SelectItem>
              ))}
            </Select>
            
            <Button
              variant="light"
              onPress={() => setStatusFilter('')}
            >
              Limpiar filtros
            </Button>
            
            {/* Estadísticas rápidas */}
            <div className="md:col-span-2 flex gap-4">
              <div className="text-center">
                <p className="text-sm text-gray-600">Pendientes</p>
                <p className="text-xl font-bold text-orange-600">
                  {activeOrders.filter(o => o.status === 'pendiente').length}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Preparando</p>
                <p className="text-xl font-bold text-blue-600">
                  {activeOrders.filter(o => o.status === 'preparando').length}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-600">Listos</p>
                <p className="text-xl font-bold text-green-600">
                  {activeOrders.filter(o => o.status === 'listo').length}
                </p>
              </div>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Mensajes de error */}
      {error && (
        <Card className="border-l-4 border-l-danger">
          <CardBody>
            <div className="flex items-center justify-between">
              <p className="text-danger-700">{error}</p>
              <Button
                variant="light"
                size="sm"
                onPress={clearError}
              >
                Cerrar
              </Button>
            </div>
          </CardBody>
        </Card>
      )}

      {/* Lista de pedidos */}
      {loading ? (
        <div className="flex justify-center py-8">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredOrders.length === 0 ? (
            <Card className="col-span-full">
              <CardBody className="text-center py-8">
                <ChefHat size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 text-lg">No hay pedidos activos</p>
                <p className="text-gray-500 text-sm mt-2">
                  Los nuevos pedidos aparecerán aquí automáticamente
                </p>
              </CardBody>
            </Card>
          ) : (
            filteredOrders.map((order) => (
              <Card 
                key={order._id} 
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between w-full">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg">
                          {utils.formatOrderNumber(order.orderNumber)}
                        </h3>
                        <Chip
                          color={utils.getStatusColor(order.status)}
                          size="sm"
                          variant="flat"
                          startContent={utils.getStatusIcon(order.status)}
                        >
                          {utils.getStatusOptions().find(s => s.key === order.status)?.label}
                        </Chip>
                      </div>
                      
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center gap-1">
                          <Users size={14} />
                          <span>Mesa {order.tableNumber}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock size={14} />
                          <span>{utils.formatTime(order.createdAt)}</span>
                        </div>
                      </div>
                    </div>
                    
                    <Badge 
                      content={order.items?.length || 0}
                      color="primary"
                      size="sm"
                    >
                      <ChefHat size={20} className="text-gray-400" />
                    </Badge>
                  </div>
                </CardHeader>

                <CardBody className="pt-0">
                  {/* Progreso del pedido */}
                  <div className="mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm text-gray-600">Progreso</span>
                      <span className="text-sm font-medium">{getOrderProgress(order.status)}%</span>
                    </div>
                    <Progress 
                      value={getOrderProgress(order.status)} 
                      color={utils.getStatusColor(order.status)}
                      size="sm"
                    />
                  </div>

                  {/* Resumen de elementos */}
                  <div className="space-y-2 mb-4">
                    {order.items?.slice(0, 3).map((item, index) => (
                      <div key={index} className="flex justify-between items-center text-sm">
                        <span>{item.quantity}x {item.menuItem?.name || 'Item'}</span>
                        <span className="text-gray-600">
                          {utils.formatCurrency(utils.calculateItemTotal(item))}
                        </span>
                      </div>
                    ))}
                    {order.items?.length > 3 && (
                      <p className="text-sm text-gray-500">
                        +{order.items.length - 3} elementos más...
                      </p>
                    )}
                  </div>

                  <Divider className="my-3" />

                  {/* Total y acciones */}
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-semibold">Total:</span>
                    <span className="font-bold text-green-600 text-lg">
                      {utils.formatCurrency(order.total)}
                    </span>
                  </div>

                  {/* Botones de acción */}
                  <div className="space-y-2">
                    <Button
                      variant="light"
                      startContent={<Eye size={16} />}
                      onPress={() => viewOrderDetails(order)}
                      className="w-full"
                    >
                      Ver detalles
                    </Button>
                    
                    {getAvailableActions(order).map((action) => (
                      <Button
                        key={action.status}
                        color={action.color}
                        variant="flat"
                        size="sm"
                        className="w-full"
                        onPress={() => handleStatusUpdate(order._id, action.status)}
                        isLoading={isUpdating}
                      >
                        {action.label}
                      </Button>
                    ))}
                  </div>
                </CardBody>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Modal de detalles del pedido */}
      <Modal isOpen={isOpen} onClose={onClose} size="2xl" scrollBehavior="inside">
        <ModalContent>
          {selectedOrder && (
            <>
              <ModalHeader>
                <div className="flex items-center gap-3">
                  <ChefHat size={24} />
                  <div>
                    <h3 className="text-xl">{utils.formatOrderNumber(selectedOrder.orderNumber)}</h3>
                    <div className="flex items-center gap-2">
                      <Chip
                        color={utils.getStatusColor(selectedOrder.status)}
                        size="sm"
                        variant="flat"
                        startContent={utils.getStatusIcon(selectedOrder.status)}
                      >
                        {utils.getStatusOptions().find(s => s.key === selectedOrder.status)?.label}
                      </Chip>
                      <span className="text-sm text-gray-600">Mesa {selectedOrder.tableNumber}</span>
                    </div>
                  </div>
                </div>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-6">
                  {/* Información general */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Hora del pedido</h4>
                      <p className="text-gray-600">{utils.formatDateTime(selectedOrder.createdAt)}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Mesero</h4>
                      <p className="text-gray-600">{selectedOrder.waiterId?.name || 'N/A'}</p>
                    </div>
                  </div>

                  <Divider />

                  {/* Elementos del pedido */}
                  <div>
                    <h4 className="font-semibold mb-3">Elementos del pedido</h4>
                    <div className="space-y-3">
                      {selectedOrder.items?.map((item, index) => (
                        <Card key={index} className="p-3">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <h5 className="font-medium">{item.menuItem?.name || 'Item'}</h5>
                              <p className="text-sm text-gray-600">
                                Cantidad: {item.quantity} × {utils.formatCurrency(item.finalPrice)}
                              </p>
                              {item.specialInstructions && (
                                <p className="text-sm text-orange-600 italic mt-1">
                                  Instrucciones: {item.specialInstructions}
                                </p>
                              )}
                            </div>
                            <div className="text-right">
                              <p className="font-semibold">
                                {utils.formatCurrency(utils.calculateItemTotal(item))}
                              </p>
                              <Chip
                                color={utils.getStatusColor(item.status)}
                                size="sm"
                                variant="flat"
                              >
                                {item.status || 'pendiente'}
                              </Chip>
                            </div>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>

                  <Divider />

                  {/* Notas del pedido */}
                  {selectedOrder.notes && (
                    <div>
                      <h4 className="font-semibold mb-2">Notas del pedido</h4>
                      <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">
                        {selectedOrder.notes}
                      </p>
                    </div>
                  )}

                  {/* Resumen financiero */}
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>{utils.formatCurrency(selectedOrder.subtotal)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Impuestos:</span>
                        <span>{utils.formatCurrency(selectedOrder.tax)}</span>
                      </div>
                      <Divider />
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total:</span>
                        <span className="text-green-600">{utils.formatCurrency(selectedOrder.total)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Cerrar
                </Button>
                {getAvailableActions(selectedOrder).map((action) => (
                  <Button
                    key={action.status}
                    color={action.color}
                    onPress={() => {
                      handleStatusUpdate(selectedOrder._id, action.status);
                      onClose();
                    }}
                    isLoading={isUpdating}
                  >
                    {action.label}
                  </Button>
                ))}
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </div>
  );
}
