import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Input,
  Select,
  SelectItem,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Chip,
  Badge,
  Divider,
  Textarea,
  Spinner
} from "@heroui/react";
import {
  ShoppingCart,
  Plus,
  Minus,
  Search,
  Filter,
  X,
  Check,
  Clock,
  DollarSign,
  ChefHat,
  Users
} from "lucide-react";
import { useMenu } from "../../contexts/menuContext.jsx";
import { useOrder } from "../../contexts/orderContext.jsx";
import { useAuth } from "../../contexts/authContext.jsx";

export default function OrderTaking() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const {
    menuItems,
    filteredMenuItems,
    loading: menuLoading,
    loadMenuItems,
    setFilters,
    utils: menuUtils
  } = useMenu();

  const {
    cart,
    loading: orderLoading,
    error,
    addToCart,
    updateCartItem,
    removeFromCart,
    clearCart,
    setTableNumber,
    setCartNotes,
    createOrderFromCart,
    clearError,
    utils: orderUtils
  } = useOrder();

  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedItem, setSelectedItem] = useState(null);
  const [customization, setCustomization] = useState({
    quantity: 1,
    specialInstructions: '',
    customIngredients: []
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [showCartModal, setShowCartModal] = useState(false);
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);

  // Cargar elementos del menú al montar el componente
  useEffect(() => {
    loadMenuItems({ available: true });
  }, [loadMenuItems]);

  // Aplicar filtros cuando cambien
  useEffect(() => {
    setFilters({
      search: searchTerm,
      category: categoryFilter,
      available: true
    });
  }, [searchTerm, categoryFilter, setFilters]);

  // Abrir modal de personalización
  const openCustomizationModal = (menuItem) => {
    setSelectedItem(menuItem);
    setCustomization({
      quantity: 1,
      specialInstructions: '',
      customIngredients: []
    });
    onOpen();
  };

  // Agregar elemento al carrito
  const handleAddToCart = () => {
    if (!selectedItem) return;

    const cartItem = {
      menuItem: selectedItem,
      quantity: customization.quantity,
      basePrice: selectedItem.basePrice,
      finalPrice: selectedItem.basePrice, // TODO: Calcular con personalizaciones
      customIngredients: customization.customIngredients,
      specialInstructions: customization.specialInstructions
    };

    addToCart(cartItem);
    onClose();
    setSelectedItem(null);
  };

  // Incrementar cantidad de elemento en carrito
  const incrementCartItem = (itemId) => {
    const item = cart.items.find(i => i.id === itemId);
    if (item) {
      updateCartItem(itemId, { quantity: item.quantity + 1 });
    }
  };

  // Decrementar cantidad de elemento en carrito
  const decrementCartItem = (itemId) => {
    const item = cart.items.find(i => i.id === itemId);
    if (item && item.quantity > 1) {
      updateCartItem(itemId, { quantity: item.quantity - 1 });
    } else {
      removeFromCart(itemId);
    }
  };

  // Procesar pedido
  const handleProcessOrder = async () => {
    if (cart.items.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    if (!cart.tableNumber) {
      alert('Debe especificar un número de mesa');
      return;
    }

    setIsSubmittingOrder(true);

    try {
      const result = await createOrderFromCart();
      
      if (result.status === 'success') {
        setShowCartModal(false);
        alert('Pedido creado exitosamente');
        navigate('/active-orders');
      }
    } catch (error) {
      console.error('Error al procesar pedido:', error);
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const totalCartItems = cart.items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Tomar Pedido</h1>
          <p className="text-gray-600 mt-1">
            Selecciona elementos del menú para crear un nuevo pedido
          </p>
        </div>
        
        <div className="flex gap-3">
          {/* Botón del carrito */}
          <Badge 
            content={totalCartItems} 
            color="danger" 
            isInvisible={totalCartItems === 0}
            className="border-2 border-white"
          >
            <Button
              color="primary"
              startContent={<ShoppingCart size={20} />}
              size="lg"
              onPress={() => setShowCartModal(true)}
              className="bg-green-500 hover:bg-green-600"
            >
              Carrito ({totalCartItems})
            </Button>
          </Badge>
        </div>
      </div>

      {/* Información de mesa */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Users size={20} />
            <span className="font-semibold">Información del Pedido</span>
          </div>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              type="number"
              label="NÚMERO DE MESA"
              placeholder="Ej: 5"
              value={cart.tableNumber || ''}
              onValueChange={setTableNumber}
              variant="bordered"
              startContent={<Users size={16} className="text-gray-400" />}
              min="1"
              step="1"
            />
            <div className="md:col-span-2">
              <Textarea
                label="NOTAS DEL PEDIDO (Opcional)"
                placeholder="Instrucciones especiales para el pedido..."
                value={cart.notes}
                onValueChange={setCartNotes}
                variant="bordered"
                minRows={1}
                maxRows={3}
                maxLength={500}
              />
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Filtros y búsqueda */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Filter size={20} />
            <span className="font-semibold">Filtros</span>
          </div>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              placeholder="Buscar en el menú..."
              startContent={<Search size={16} />}
              value={searchTerm}
              onValueChange={setSearchTerm}
              variant="bordered"
            />

            <Select
              placeholder="Todas las categorías"
              selectedKeys={categoryFilter ? [categoryFilter] : []}
              onSelectionChange={(keys) => {
                const category = Array.from(keys)[0] || '';
                setCategoryFilter(category);
              }}
              variant="bordered"
            >
              {menuUtils.getCategoryOptions().map((option) => (
                <SelectItem 
                  key={option.key} 
                  startContent={menuUtils.getCategoryIcon(option.key)}
                >
                  {option.label}
                </SelectItem>
              ))}
            </Select>

            <Button
              variant="light"
              onPress={() => {
                setSearchTerm('');
                setCategoryFilter('');
              }}
            >
              Limpiar filtros
            </Button>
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

      {/* Menú de elementos */}
      {menuLoading ? (
        <div className="flex justify-center py-8">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMenuItems.length === 0 ? (
            <Card className="col-span-full">
              <CardBody className="text-center py-8">
                <ChefHat size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 text-lg">No se encontraron elementos disponibles</p>
                <p className="text-gray-500 text-sm mt-2">
                  Intenta ajustar los filtros de búsqueda
                </p>
              </CardBody>
            </Card>
          ) : (
            filteredMenuItems.map((item) => (
              <Card 
                key={item._id} 
                className="hover:shadow-lg transition-shadow cursor-pointer"
                isPressable
                onPress={() => openCustomizationModal(item)}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between w-full">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{menuUtils.getCategoryIcon(item.category)}</span>
                      <div>
                        <h3 className="font-semibold text-lg">{item.name}</h3>
                        <Chip
                          color={menuUtils.getCategoryColor(item.category)}
                          size="sm"
                          variant="flat"
                          className="mt-1"
                        >
                          {menuUtils.getCategoryOptions().find(cat => cat.key === item.category)?.label}
                        </Chip>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardBody className="pt-0">
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {item.description || 'Sin descripción'}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2">
                      <DollarSign size={16} className="text-green-600" />
                      <span className="font-semibold text-green-600 text-lg">
                        {menuUtils.formatPrice(item.basePrice)}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-gray-500" />
                      <span className="text-sm text-gray-600">
                        {item.preparationTime || 15} min
                      </span>
                    </div>
                  </div>

                  <Button
                    color="primary"
                    startContent={<Plus size={16} />}
                    className="w-full bg-orange-500 hover:bg-orange-600"
                    onPress={() => openCustomizationModal(item)}
                  >
                    Agregar al pedido
                  </Button>
                </CardBody>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Modal de personalización */}
      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalContent>
          {selectedItem && (
            <>
              <ModalHeader>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{menuUtils.getCategoryIcon(selectedItem.category)}</span>
                  <div>
                    <h3 className="text-xl">{selectedItem.name}</h3>
                    <p className="text-green-600 font-semibold text-lg">
                      {menuUtils.formatPrice(selectedItem.basePrice)}
                    </p>
                  </div>
                </div>
              </ModalHeader>
              <ModalBody>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Descripción</h4>
                    <p className="text-gray-600">
                      {selectedItem.description || 'Sin descripción disponible'}
                    </p>
                  </div>

                  <Divider />

                  <div>
                    <h4 className="font-semibold mb-3">Cantidad</h4>
                    <div className="flex items-center gap-3">
                      <Button
                        isIconOnly
                        variant="bordered"
                        onPress={() => setCustomization(prev => ({ 
                          ...prev, 
                          quantity: Math.max(1, prev.quantity - 1) 
                        }))}
                      >
                        <Minus size={16} />
                      </Button>
                      <span className="text-xl font-semibold min-w-[2ch] text-center">
                        {customization.quantity}
                      </span>
                      <Button
                        isIconOnly
                        variant="bordered"
                        onPress={() => setCustomization(prev => ({ 
                          ...prev, 
                          quantity: prev.quantity + 1 
                        }))}
                      >
                        <Plus size={16} />
                      </Button>
                    </div>
                  </div>

                  <Divider />

                  <div>
                    <h4 className="font-semibold mb-3">Instrucciones especiales</h4>
                    <Textarea
                      placeholder="Ej: Sin cebolla, punto medio, extra salsa..."
                      value={customization.specialInstructions}
                      onValueChange={(value) => setCustomization(prev => ({ 
                        ...prev, 
                        specialInstructions: value 
                      }))}
                      variant="bordered"
                      minRows={2}
                      maxRows={4}
                      maxLength={200}
                    />
                  </div>

                  <Divider />

                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold">Total:</span>
                      <span className="text-xl font-bold text-green-600">
                        {menuUtils.formatPrice(selectedItem.basePrice * customization.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Cancelar
                </Button>
                <Button
                  color="primary"
                  onPress={handleAddToCart}
                  startContent={<ShoppingCart size={16} />}
                  className="bg-green-500 hover:bg-green-600"
                >
                  Agregar al carrito
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Modal del carrito */}
      <Modal 
        isOpen={showCartModal} 
        onClose={() => setShowCartModal(false)} 
        size="2xl"
        scrollBehavior="inside"
      >
        <ModalContent>
          <ModalHeader>
            <div className="flex items-center gap-3">
              <ShoppingCart size={24} />
              <span>Carrito de Pedido</span>
              {cart.tableNumber && (
                <Chip color="primary" variant="flat">
                  Mesa {cart.tableNumber}
                </Chip>
              )}
            </div>
          </ModalHeader>
          <ModalBody>
            {cart.items.length === 0 ? (
              <div className="text-center py-8">
                <ShoppingCart size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600">El carrito está vacío</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.items.map((item) => (
                  <Card key={item.id}>
                    <CardBody>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold">{item.menuItem.name}</h4>
                          <p className="text-sm text-gray-600 mb-2">
                            {orderUtils.formatCurrency(item.finalPrice)} c/u
                          </p>
                          {item.specialInstructions && (
                            <p className="text-sm text-orange-600 italic">
                              {item.specialInstructions}
                            </p>
                          )}
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Button
                            isIconOnly
                            size="sm"
                            variant="bordered"
                            onPress={() => decrementCartItem(item.id)}
                          >
                            <Minus size={14} />
                          </Button>
                          <span className="min-w-[2ch] text-center">{item.quantity}</span>
                          <Button
                            isIconOnly
                            size="sm"
                            variant="bordered"
                            onPress={() => incrementCartItem(item.id)}
                          >
                            <Plus size={14} />
                          </Button>
                          <Button
                            isIconOnly
                            size="sm"
                            color="danger"
                            variant="light"
                            onPress={() => removeFromCart(item.id)}
                          >
                            <X size={14} />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center mt-2 pt-2 border-t">
                        <span className="text-sm text-gray-600">Subtotal:</span>
                        <span className="font-semibold">
                          {orderUtils.formatCurrency(orderUtils.calculateItemTotal(item))}
                        </span>
                      </div>
                    </CardBody>
                  </Card>
                ))}
                
                <Divider />
                
                {/* Resumen del pedido */}
                <div className="space-y-2 bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span>{orderUtils.formatCurrency(cart.subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Impuestos:</span>
                    <span>{orderUtils.formatCurrency(cart.tax)}</span>
                  </div>
                  <Divider />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total:</span>
                    <span className="text-green-600">{orderUtils.formatCurrency(cart.total)}</span>
                  </div>
                </div>
              </div>
            )}
          </ModalBody>
          <ModalFooter>
            <Button 
              variant="light" 
              onPress={() => setShowCartModal(false)}
            >
              Continuar comprando
            </Button>
            {cart.items.length > 0 && (
              <>
                <Button
                  color="danger"
                  variant="light"
                  onPress={clearCart}
                >
                  Vaciar carrito
                </Button>
                <Button
                  color="primary"
                  onPress={handleProcessOrder}
                  isLoading={isSubmittingOrder}
                  startContent={!isSubmittingOrder && <Check size={16} />}
                  className="bg-green-500 hover:bg-green-600"
                  isDisabled={!cart.tableNumber || cart.items.length === 0}
                >
                  {isSubmittingOrder ? 'Procesando...' : 'Procesar Pedido'}
                </Button>
              </>
            )}
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
}
