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
  Switch,
  Chip,
  Divider,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Spinner
} from "@heroui/react";
import {
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Eye,
  EyeOff,
  DollarSign,
  Clock,
  ChefHat
} from "lucide-react";
import { useMenu } from "../../contexts/menuContext.jsx";
import { useAuth } from "../../contexts/authContext.jsx";

export default function MenuManagement() {
  const navigate = useNavigate();
  const {
    menuItems,
    filteredMenuItems,
    loading,
    error,
    filters,
    loadMenuItems,
    deleteMenuItem,
    updateAvailability,
    setFilters,
    clearError,
    utils
  } = useMenu();

  const { user } = useAuth();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [selectedItem, setSelectedItem] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  // Cargar elementos del menú al montar el componente
  useEffect(() => {
    loadMenuItems();
  }, [loadMenuItems]);

  // Manejar cambios en filtros
  const handleFilterChange = (key, value) => {
    setFilters({ [key]: value });
    // Recargar con nuevos filtros
    loadMenuItems({ ...filters, [key]: value });
  };

  // Manejar cambio de disponibilidad
  const handleAvailabilityToggle = async (item) => {
    try {
      await updateAvailability(item._id, !item.isAvailable);
    } catch (error) {
      console.error('Error al cambiar disponibilidad:', error);
    }
  };

  // Confirmar eliminación
  const confirmDelete = (item) => {
    setItemToDelete(item);
    setDeleteModalOpen(true);
  };

  // Eliminar elemento
  const handleDelete = async () => {
    if (itemToDelete) {
      try {
        await deleteMenuItem(itemToDelete._id);
        setDeleteModalOpen(false);
        setItemToDelete(null);
      } catch (error) {
        console.error('Error al eliminar elemento:', error);
      }
    }
  };

  // Ver detalles del elemento
  const viewItemDetails = (item) => {
    setSelectedItem(item);
    onOpen();
  };

  // Verificar permisos de administrador
  const canManageMenu = user?.role === 'gerente' || user?.role === 'owner';
  
  // Debug temporal
  console.log('Usuario actual:', user);
  console.log('Puede gestionar menú:', canManageMenu);

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Gestión de Menú</h1>
          <p className="text-gray-600 mt-1">
            Administra los elementos del menú de tu restaurante
          </p>
        </div>
        
        {canManageMenu && (
          <Button
            color="primary"
            startContent={<Plus size={20} />}
            size="lg"
            className="bg-green-500 hover:bg-green-600"
            onPress={() => navigate('/menu-management/new')}
          >
            Nuevo Elemento
          </Button>
        )}
      </div>

      {/* Filtros y búsqueda */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Filter size={20} />
            <span className="font-semibold">Filtros</span>
          </div>
        </CardHeader>
        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Búsqueda */}
            <Input
              placeholder="Buscar elementos..."
              startContent={<Search size={16} />}
              value={filters.search}
              onValueChange={(value) => handleFilterChange('search', value)}
              variant="bordered"
            />

            {/* Filtro por categoría */}
            <Select
              placeholder="Todas las categorías"
              selectedKeys={filters.category ? [filters.category] : []}
              onSelectionChange={(keys) => {
                const category = Array.from(keys)[0] || '';
                handleFilterChange('category', category);
              }}
              variant="bordered"
            >
              {utils.getCategoryOptions().map((option) => (
                <SelectItem 
                  key={option.key} 
                  startContent={utils.getCategoryIcon(option.key)}
                >
                  {option.label}
                </SelectItem>
              ))}
            </Select>

            {/* Filtro por disponibilidad */}
            <Select
              placeholder="Disponibilidad"
              selectedKeys={filters.available !== null ? [filters.available.toString()] : []}
              onSelectionChange={(keys) => {
                const available = Array.from(keys)[0];
                handleFilterChange('available', available === 'true' ? true : available === 'false' ? false : null);
              }}
              variant="bordered"
            >
              <SelectItem key="true" startContent={<Eye size={16} />}>
                Disponible
              </SelectItem>
              <SelectItem key="false" startContent={<EyeOff size={16} />}>
                No disponible
              </SelectItem>
            </Select>

            {/* Limpiar filtros */}
            <Button
              variant="light"
              onPress={() => {
                setFilters({ category: '', available: null, search: '' });
                loadMenuItems();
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

      {/* Lista de elementos */}
      {loading ? (
        <div className="flex justify-center py-8">
          <Spinner size="lg" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredMenuItems.length === 0 ? (
            <Card className="col-span-full">
              <CardBody className="text-center py-8">
                <ChefHat size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600 text-lg">No se encontraron elementos del menú</p>
                <p className="text-gray-500 text-sm mt-2">
                  {menuItems.length === 0 
                    ? 'Comienza agregando tu primer elemento al menú'
                    : 'Intenta ajustar los filtros de búsqueda'
                  }
                </p>
              </CardBody>
            </Card>
          ) : (
            filteredMenuItems.map((item) => (
              <Card 
                key={item._id} 
                className={`hover:shadow-lg transition-shadow ${!item.isAvailable ? 'opacity-60' : ''}`}
              >
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between w-full">
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{utils.getCategoryIcon(item.category)}</span>
                      <div>
                        <h3 className="font-semibold text-lg">{item.name}</h3>
                        <Chip
                          color={utils.getCategoryColor(item.category)}
                          size="sm"
                          variant="flat"
                          className="mt-1"
                        >
                          {utils.getCategoryOptions().find(cat => cat.key === item.category)?.label}
                        </Chip>
                      </div>
                    </div>
                    
                    {/* Switch de disponibilidad */}
                    <Switch
                      isSelected={item.isAvailable}
                      onValueChange={() => handleAvailabilityToggle(item)}
                      size="sm"
                      color="success"
                      isDisabled={!canManageMenu && user?.role !== 'mesero'}
                    />
                  </div>
                </CardHeader>

                <CardBody className="pt-0">
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {item.description || 'Sin descripción'}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2">
                      <DollarSign size={16} className="text-green-600" />
                      <span className="font-semibold text-green-600">
                        {utils.formatPrice(item.basePrice)}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Clock size={16} className="text-gray-500" />
                      <span className="text-sm text-gray-600">
                        {item.preparationTime || 15} min
                      </span>
                    </div>
                  </div>

                  <Divider className="my-3" />

                  {/* Acciones */}
                  <div className="flex justify-between items-center">
                    <Button
                      size="sm"
                      variant="light"
                      onPress={() => viewItemDetails(item)}
                    >
                      Ver detalles
                    </Button>
                    
                    {canManageMenu && (
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="light"
                          color="primary"
                          isIconOnly
                          onPress={() => navigate(`/menu-management/edit/${item._id}`)}
                        >
                          <Edit size={16} />
                        </Button>
                        <Button
                          size="sm"
                          variant="light"
                          color="danger"
                          isIconOnly
                          onPress={() => confirmDelete(item)}
                        >
                          <Trash2 size={16} />
                        </Button>
                      </div>
                    )}
                  </div>
                </CardBody>
              </Card>
            ))
          )}
        </div>
      )}

      {/* Modal de detalles */}
      <Modal isOpen={isOpen} onClose={onClose} size="lg">
        <ModalContent>
          {selectedItem && (
            <>
              <ModalHeader>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{utils.getCategoryIcon(selectedItem.category)}</span>
                  <div>
                    <h3 className="text-xl">{selectedItem.name}</h3>
                    <Chip
                      color={utils.getCategoryColor(selectedItem.category)}
                      size="sm"
                      variant="flat"
                    >
                      {utils.getCategoryOptions().find(cat => cat.key === selectedItem.category)?.label}
                    </Chip>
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

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-semibold mb-2">Precio</h4>
                      <p className="text-green-600 font-semibold text-lg">
                        {utils.formatPrice(selectedItem.basePrice)}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2">Tiempo de preparación</h4>
                      <p className="text-gray-600">
                        {selectedItem.preparationTime || 15} minutos
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Estado</h4>
                    <Chip
                      color={selectedItem.isAvailable ? 'success' : 'danger'}
                      variant="flat"
                    >
                      {selectedItem.isAvailable ? 'Disponible' : 'No disponible'}
                    </Chip>
                  </div>
                </div>
              </ModalBody>
              <ModalFooter>
                <Button variant="light" onPress={onClose}>
                  Cerrar
                </Button>
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>

      {/* Modal de confirmación de eliminación */}
      <Modal isOpen={deleteModalOpen} onClose={() => setDeleteModalOpen(false)}>
        <ModalContent>
          <ModalHeader>Confirmar eliminación</ModalHeader>
          <ModalBody>
            <p>
              ¿Estás seguro de que deseas eliminar el elemento "{itemToDelete?.name}"?
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Esta acción no se puede deshacer.
            </p>
          </ModalBody>
          <ModalFooter>
            <Button
              variant="light"
              onPress={() => setDeleteModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              color="danger"
              onPress={handleDelete}
              isLoading={loading}
            >
              Eliminar
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
}
