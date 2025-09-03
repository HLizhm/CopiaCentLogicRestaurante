import React, { useState, useEffect } from 'react';
import {
  Input,
  Select,
  SelectItem,
  Button,
  Card,
  CardBody,
  Divider
} from '@heroui/react';
import { Save, X, Users, MapPin, Hash } from 'lucide-react';
import { useTable } from '../../contexts/tableContext';

const TableForm = ({ table, onSave, onCancel }) => {
  const { createTable, updateTable, loading } = useTable();

  // Estado del formulario
  const [formData, setFormData] = useState({
    number: '',
    capacity: '',
    location: 'interior',
    status: 'disponible'
  });

  const [errors, setErrors] = useState({});

  // Cargar datos si estamos editando
  useEffect(() => {
    if (table) {
      setFormData({
        number: table.number.toString(),
        capacity: table.capacity.toString(),
        location: table.location,
        status: table.status
      });
    }
  }, [table]);

  // Manejar cambios en el formulario
  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Limpiar error del campo
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  // Validar formulario
  const validateForm = () => {
    const newErrors = {};

    // Validar número de mesa
    if (!formData.number) {
      newErrors.number = 'El número de mesa es requerido';
    } else if (parseInt(formData.number) < 1) {
      newErrors.number = 'El número de mesa debe ser mayor a 0';
    } else if (parseInt(formData.number) > 999) {
      newErrors.number = 'El número de mesa no puede ser mayor a 999';
    }

    // Validar capacidad
    if (!formData.capacity) {
      newErrors.capacity = 'La capacidad es requerida';
    } else if (parseInt(formData.capacity) < 1) {
      newErrors.capacity = 'La capacidad debe ser mayor a 0';
    } else if (parseInt(formData.capacity) > 20) {
      newErrors.capacity = 'La capacidad no puede ser mayor a 20';
    }

    // Validar ubicación
    if (!formData.location) {
      newErrors.location = 'La ubicación es requerida';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Manejar envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const tableData = {
        number: parseInt(formData.number),
        capacity: parseInt(formData.capacity),
        location: formData.location,
        status: formData.status
      };

      if (table) {
        // Actualizar mesa existente
        await updateTable(table._id, tableData);
      } else {
        // Crear nueva mesa
        await createTable(tableData);
      }

      onSave();
    } catch (error) {
      // El error se maneja en el contexto
      console.error('Error guardando mesa:', error);
    }
  };

  return (
    <Card>
      <CardBody className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Información básica */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Información de la Mesa
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Número de Mesa"
                placeholder="Ej: 1, 2, 3..."
                startContent={<Hash size={20} />}
                value={formData.number}
                onChange={(e) => handleChange('number', e.target.value)}
                isInvalid={!!errors.number}
                errorMessage={errors.number}
                type="number"
                min="1"
                max="999"
                isRequired
              />

              <Input
                label="Capacidad"
                placeholder="Número de personas"
                startContent={<Users size={20} />}
                value={formData.capacity}
                onChange={(e) => handleChange('capacity', e.target.value)}
                isInvalid={!!errors.capacity}
                errorMessage={errors.capacity}
                type="number"
                min="1"
                max="20"
                isRequired
              />
            </div>
          </div>

          <Divider />

          {/* Configuración */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Configuración
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Ubicación"
                placeholder="Selecciona la ubicación"
                startContent={<MapPin size={20} />}
                selectedKeys={formData.location ? [formData.location] : []}
                onSelectionChange={(keys) => {
                  const value = Array.from(keys)[0] || '';
                  handleChange('location', value);
                }}
                isInvalid={!!errors.location}
                errorMessage={errors.location}
                isRequired
              >
                <SelectItem key="interior">Interior</SelectItem>
                <SelectItem key="exterior">Exterior</SelectItem>
                <SelectItem key="privado">Privado</SelectItem>
              </Select>

              {table && (
                <Select
                  label="Estado"
                  placeholder="Selecciona el estado"
                  selectedKeys={formData.status ? [formData.status] : []}
                  onSelectionChange={(keys) => {
                    const value = Array.from(keys)[0] || '';
                    handleChange('status', value);
                  }}
                  description="Cambiar estado puede afectar disponibilidad"
                >
                  <SelectItem key="disponible">Disponible</SelectItem>
                  <SelectItem key="ocupada">Ocupada</SelectItem>
                  <SelectItem key="reservada">Reservada</SelectItem>
                  <SelectItem key="mantenimiento">Mantenimiento</SelectItem>
                </Select>
              )}
            </div>
          </div>

          {/* Información adicional para edición */}
          {table && (
            <>
              <Divider />
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Información Adicional
                </h3>
                
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <p className="text-sm">
                    <span className="font-medium">Creada:</span>{' '}
                    {new Date(table.createdAt).toLocaleString('es-ES')}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Última actualización:</span>{' '}
                    {new Date(table.updatedAt).toLocaleString('es-ES')}
                  </p>
                  {table.currentOrder && (
                    <p className="text-sm">
                      <span className="font-medium">Orden actual:</span>{' '}
                      #{table.currentOrder.orderNumber || 'N/A'}
                    </p>
                  )}
                  {table.reservationTime && (
                    <p className="text-sm">
                      <span className="font-medium">Reserva:</span>{' '}
                      {new Date(table.reservationTime).toLocaleString('es-ES')}
                    </p>
                  )}
                </div>
              </div>
            </>
          )}

          <Divider />

          {/* Acciones */}
          <div className="flex gap-3 justify-end">
            <Button
              variant="light"
              onPress={onCancel}
              startContent={<X size={20} />}
            >
              Cancelar
            </Button>
            
            <Button
              type="submit"
              color="primary"
              isLoading={loading}
              startContent={!loading && <Save size={20} />}
            >
              {table ? 'Actualizar Mesa' : 'Crear Mesa'}
            </Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
};

export default TableForm;
