import React, { useState, useEffect } from 'react';
import {
  Card,
  CardBody,
  Button,
  Input,
  Select,
  SelectItem,
  Chip,
  Tooltip,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Tabs,
  Tab,
  Progress
} from '@heroui/react';
import {
  Plus,
  Search,
  Filter,
  Users,
  Clock,
  Settings,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useTable } from '../../contexts/tableContext';
import { useAuth } from '../../contexts/authContext';
import TableForm from './TableForm';
import TableCard from './TableCard';
import TableStatusModal from './TableStatusModal';
import Loader from '../../components/Loader/Loader';

const TableManagement = () => {
  const {
    tables,
    loading,
    error,
    statusCounts,
    filters,
    getTables,
    deleteTable,
    canManageTables,
    canUpdateTableStatus,
    applyFilters,
    clearFilters,
    clearError
  } = useTable();

  const { user } = useAuth();

  // Estados locales
  const [selectedTable, setSelectedTable] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [localFilters, setLocalFilters] = useState(filters);
  const [selectedTab, setSelectedTab] = useState('todos');

  // Modales
  const { 
    isOpen: isFormOpen, 
    onOpen: onFormOpen, 
    onClose: onFormClose 
  } = useDisclosure();
  
  const { 
    isOpen: isStatusOpen, 
    onOpen: onStatusOpen, 
    onClose: onStatusClose 
  } = useDisclosure();
  
  const { 
    isOpen: isDeleteOpen, 
    onOpen: onDeleteOpen, 
    onClose: onDeleteClose 
  } = useDisclosure();

  // Cargar mesas al montar el componente
  useEffect(() => {
    getTables();
  }, [getTables]);

  // Limpiar error cuando el componente se desmonta
  useEffect(() => {
    return () => {
      clearError();
    };
  }, [clearError]);

  // Filtrar mesas localmente
  const getFilteredTables = () => {
    let filtered = [...tables];

    // Filtro por búsqueda
    if (searchTerm) {
      filtered = filtered.filter(table =>
        table.number.toString().includes(searchTerm) ||
        table.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtro por estado (tab seleccionada)
    if (selectedTab !== 'todos') {
      filtered = filtered.filter(table => table.status === selectedTab);
    }

    // Filtros adicionales
    if (localFilters.capacity) {
      filtered = filtered.filter(table => table.capacity >= parseInt(localFilters.capacity));
    }

    return filtered;
  };

  // Manejar creación/edición de mesa
  const handleTableSave = () => {
    onFormClose();
    setSelectedTable(null);
    getTables(); // Refrescar lista
  };

  // Manejar eliminación de mesa
  const handleDeleteTable = async () => {
    try {
      await deleteTable(selectedTable._id);
      onDeleteClose();
      setSelectedTable(null);
    } catch (error) {
      console.error('Error eliminando mesa:', error);
    }
  };

  // Manejar actualización de estado
  const handleStatusUpdate = () => {
    onStatusClose();
    setSelectedTable(null);
    getTables(); // Refrescar lista
  };

  // Aplicar filtros
  const handleApplyFilters = () => {
    applyFilters(localFilters);
  };

  // Limpiar filtros
  const handleClearFilters = () => {
    setLocalFilters({ status: '', capacity: '' });
    setSearchTerm('');
    setSelectedTab('todos');
    clearFilters();
  };

  // Abrir modal de edición
  const handleEditTable = (table) => {
    setSelectedTable(table);
    onFormOpen();
  };

  // Abrir modal de estado
  const handleStatusChange = (table) => {
    setSelectedTable(table);
    onStatusOpen();
  };

  // Abrir modal de eliminación
  const handleDeleteClick = (table) => {
    setSelectedTable(table);
    onDeleteOpen();
  };

  // Obtener color del chip según el estado
  const getStatusColor = (status) => {
    const colors = {
      disponible: 'success',
      ocupada: 'danger',
      reservada: 'warning',
      mantenimiento: 'default'
    };
    return colors[status] || 'default';
  };

  // Obtener texto del estado
  const getStatusText = (status) => {
    const texts = {
      disponible: 'Disponible',
      ocupada: 'Ocupada',
      reservada: 'Reservada',
      mantenimiento: 'Mantenimiento'
    };
    return texts[status] || status;
  };

  const filteredTables = getFilteredTables();

  if (loading && tables.length === 0) {
    return <Loader />;
  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Gestión de Mesas
          </h1>
          <p className="text-gray-600">
            Administra las mesas de tu restaurante
          </p>
        </div>
        
        {canManageTables() && (
          <Button
            color="primary"
            startContent={<Plus size={20} />}
            onPress={onFormOpen}
            className="mt-4 lg:mt-0"
          >
            Nueva Mesa
          </Button>
        )}
      </div>

      {/* Error */}
      {error && (
        <Card className="mb-6 border-l-4 border-l-danger">
          <CardBody className="flex flex-row items-center gap-3">
            <AlertCircle className="text-danger" size={20} />
            <span className="text-danger">{error}</span>
          </CardBody>
        </Card>
      )}

      {/* Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardBody className="flex flex-row items-center gap-3">
            <div className="p-2 bg-success-100 rounded-lg">
              <CheckCircle className="text-success" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Disponibles</p>
              <p className="text-2xl font-bold text-success">
                {statusCounts.disponible}
              </p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex flex-row items-center gap-3">
            <div className="p-2 bg-danger-100 rounded-lg">
              <Users className="text-danger" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Ocupadas</p>
              <p className="text-2xl font-bold text-danger">
                {statusCounts.ocupada}
              </p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex flex-row items-center gap-3">
            <div className="p-2 bg-warning-100 rounded-lg">
              <Clock className="text-warning" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Reservadas</p>
              <p className="text-2xl font-bold text-warning">
                {statusCounts.reservada}
              </p>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardBody className="flex flex-row items-center gap-3">
            <div className="p-2 bg-default-100 rounded-lg">
              <Settings className="text-default-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">Mantenimiento</p>
              <p className="text-2xl font-bold text-default-600">
                {statusCounts.mantenimiento}
              </p>
            </div>
          </CardBody>
        </Card>
      </div>

      {/* Filtros y Búsqueda */}
      <Card className="mb-6">
        <CardBody>
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Buscar por número o ubicación..."
                startContent={<Search size={20} />}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            
            <div className="flex gap-2">
              <Select
                placeholder="Capacidad mínima"
                selectedKeys={localFilters.capacity ? [localFilters.capacity] : []}
                onSelectionChange={(keys) => {
                  const value = Array.from(keys)[0] || '';
                  setLocalFilters(prev => ({ ...prev, capacity: value }));
                }}
                className="w-48"
              >
                <SelectItem key="2">2 personas</SelectItem>
                <SelectItem key="4">4 personas</SelectItem>
                <SelectItem key="6">6 personas</SelectItem>
                <SelectItem key="8">8 personas</SelectItem>
              </Select>
              
              <Button
                variant="flat"
                startContent={<Filter size={20} />}
                onPress={handleApplyFilters}
              >
                Filtrar
              </Button>
              
              <Button
                variant="light"
                onPress={handleClearFilters}
              >
                Limpiar
              </Button>
            </div>
          </div>
        </CardBody>
      </Card>

      {/* Tabs por Estado */}
      <Tabs
        selectedKey={selectedTab}
        onSelectionChange={setSelectedTab}
        className="mb-6"
      >
        <Tab key="todos" title="Todas">
          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-4">
              Mostrando {filteredTables.length} de {tables.length} mesas
            </p>
          </div>
        </Tab>
        <Tab key="disponible" title={`Disponibles (${statusCounts.disponible})`}>
          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-4">
              Mesas disponibles para asignar
            </p>
          </div>
        </Tab>
        <Tab key="ocupada" title={`Ocupadas (${statusCounts.ocupada})`}>
          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-4">
              Mesas actualmente con clientes
            </p>
          </div>
        </Tab>
        <Tab key="reservada" title={`Reservadas (${statusCounts.reservada})`}>
          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-4">
              Mesas con reservas activas
            </p>
          </div>
        </Tab>
        <Tab key="mantenimiento" title={`Mantenimiento (${statusCounts.mantenimiento})`}>
          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-4">
              Mesas fuera de servicio
            </p>
          </div>
        </Tab>
      </Tabs>

      {/* Lista de Mesas */}
      {loading && tables.length > 0 && (
        <Progress 
          isIndeterminate 
          className="mb-4" 
          label="Actualizando mesas..."
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredTables.map(table => (
          <TableCard
            key={table._id}
            table={table}
            canManage={canManageTables()}
            canUpdateStatus={canUpdateTableStatus()}
            onEdit={handleEditTable}
            onStatusChange={handleStatusChange}
            onDelete={handleDeleteClick}
          />
        ))}
      </div>

      {filteredTables.length === 0 && !loading && (
        <Card>
          <CardBody className="text-center py-12">
            <Users className="mx-auto text-gray-400 mb-4" size={48} />
            <p className="text-gray-600 text-lg">
              {searchTerm || localFilters.capacity || selectedTab !== 'todos'
                ? 'No se encontraron mesas con los filtros aplicados'
                : 'No hay mesas registradas'}
            </p>
            {canManageTables() && (
              <Button
                color="primary"
                startContent={<Plus size={20} />}
                onPress={onFormOpen}
                className="mt-4"
              >
                Crear Primera Mesa
              </Button>
            )}
          </CardBody>
        </Card>
      )}

      {/* Modal de Formulario */}
      <Modal
        isOpen={isFormOpen}
        onClose={onFormClose}
        size="lg"
        scrollBehavior="inside"
      >
        <ModalContent>
          <ModalHeader>
            {selectedTable ? 'Editar Mesa' : 'Nueva Mesa'}
          </ModalHeader>
          <ModalBody>
            <TableForm
              table={selectedTable}
              onSave={handleTableSave}
              onCancel={onFormClose}
            />
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Modal de Estado */}
      <Modal
        isOpen={isStatusOpen}
        onClose={onStatusClose}
        size="lg"
      >
        <ModalContent>
          <ModalHeader>
            Cambiar Estado - Mesa {selectedTable?.number}
          </ModalHeader>
          <ModalBody>
            <TableStatusModal
              table={selectedTable}
              onUpdate={handleStatusUpdate}
              onCancel={onStatusClose}
            />
          </ModalBody>
        </ModalContent>
      </Modal>

      {/* Modal de Confirmación de Eliminación */}
      <Modal
        isOpen={isDeleteOpen}
        onClose={onDeleteClose}
      >
        <ModalContent>
          <ModalHeader className="text-danger">
            Confirmar Eliminación
          </ModalHeader>
          <ModalBody>
            <p>
              ¿Estás seguro de que deseas eliminar la mesa{' '}
              <strong>{selectedTable?.number}</strong>?
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Esta acción no se puede deshacer.
            </p>
          </ModalBody>
          <ModalFooter>
            <Button
              variant="light"
              onPress={onDeleteClose}
            >
              Cancelar
            </Button>
            <Button
              color="danger"
              onPress={handleDeleteTable}
              startContent={<Trash2 size={16} />}
            >
              Eliminar
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </div>
  );
};

export default TableManagement;
