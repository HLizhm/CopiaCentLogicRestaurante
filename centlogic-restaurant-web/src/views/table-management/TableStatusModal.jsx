import React, { useState, useEffect } from 'react';
import {
  Button,
  Card,
  CardBody,
  Select,
  SelectItem,
  Input,
  Textarea,
  DatePicker,
  Divider,
  Chip
} from '@heroui/react';
import {
  Save,
  X,
  Users,
  Phone,
  Mail,
  Calendar,
  User,
  CheckCircle,
  AlertCircle,
  Clock,
  Settings
} from 'lucide-react';
import { useTable } from '../../contexts/tableContext';
import { parseDate, getLocalTimeZone } from '@internationalized/date';

const TableStatusModal = ({ table, onUpdate, onCancel }) => {
  const { updateTableStatus, loading } = useTable();

  // Estado del formulario
  const [formData, setFormData] = useState({
    status: table?.status || 'disponible',
    reservationTime: null,
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    partySize: '',
    notes: ''
  });

  const [errors, setErrors] = useState({});

  // Cargar datos existentes si es una reserva
  useEffect(() => {
    if (table) {
      const reservationDate = table.reservationTime 
        ? parseDate(new Date(table.reservationTime).toISOString().split('T')[0])
        : null;

      setFormData({
        status: table.status,
        reservationTime: reservationDate,
        customerName: table.reservationCustomer?.name || '',
        customerPhone: table.reservationCustomer?.phone || '',
        customerEmail: table.reservationCustomer?.email || '',
        partySize: table.reservationCustomer?.partySize?.toString() || '',
        notes: ''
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

  // Validar formulario según el estado
  const validateForm = () => {
    const newErrors = {};

    // Validaciones para reserva
    if (formData.status === 'reservada') {
      if (!formData.reservationTime) {
        newErrors.reservationTime = 'La fecha de reserva es requerida';
      }

      if (!formData.customerName.trim()) {
        newErrors.customerName = 'El nombre del cliente es requerido';
      }

      if (!formData.partySize) {
        newErrors.partySize = 'El número de personas es requerido';
      } else if (parseInt(formData.partySize) < 1) {
        newErrors.partySize = 'Debe ser al menos 1 persona';
      } else if (parseInt(formData.partySize) > table.capacity) {
        newErrors.partySize = `No puede exceder la capacidad de la mesa (${table.capacity})`;
      }

      // Validar email si se proporciona
      if (formData.customerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.customerEmail)) {
        newErrors.customerEmail = 'Email inválido';
      }

      // Validar teléfono si se proporciona
      if (formData.customerPhone && !/^\d{8,15}$/.test(formData.customerPhone.replace(/\s|-/g, ''))) {
        newErrors.customerPhone = 'Teléfono inválido';
      }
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
      const updateData = {};

      if (formData.status === 'reservada') {
        // Convertir fecha a ISO string
        const reservationDate = new Date(formData.reservationTime.toString());
        
        updateData.reservationTime = reservationDate.toISOString();
        updateData.reservationCustomer = {
          name: formData.customerName.trim(),
          phone: formData.customerPhone.trim(),
          email: formData.customerEmail.trim(),
          partySize: parseInt(formData.partySize)
        };
      }

      await updateTableStatus(table._id, formData.status, updateData);
      onUpdate();
    } catch (error) {
      console.error('Error actualizando estado de mesa:', error);
    }
  };

  // Obtener opciones de estado válidas según el estado actual
  const getValidStatuses = () => {
    const current = table?.status;
    const validTransitions = {
      'disponible': ['ocupada', 'reservada', 'mantenimiento'],
      'ocupada': ['disponible'],
      'reservada': ['disponible', 'ocupada'],
      'mantenimiento': ['disponible']
    };

    return validTransitions[current] || [];
  };

  // Obtener información del estado
  const getStatusInfo = (status) => {
    const info = {
      disponible: {
        color: 'success',
        icon: <CheckCircle size={16} />,
        label: 'Disponible',
        description: 'Mesa libre para asignar'
      },
      ocupada: {
        color: 'danger',
        icon: <Users size={16} />,
        label: 'Ocupada',
        description: 'Mesa con clientes activos'
      },
      reservada: {
        color: 'warning',
        icon: <Clock size={16} />,
        label: 'Reservada',
        description: 'Mesa reservada para una fecha específica'
      },
      mantenimiento: {
        color: 'default',
        icon: <Settings size={16} />,
        label: 'Mantenimiento',
        description: 'Mesa fuera de servicio'
      }
    };

    return info[status] || info.disponible;
  };

  const validStatuses = getValidStatuses();
  const showReservationForm = formData.status === 'reservada';

  return (
    <Card>
      <CardBody className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Estado actual */}
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Mesa {table?.number}
            </h3>
            <div className="flex items-center justify-center gap-2">
              <span className="text-sm text-gray-600">Estado actual:</span>
              <Chip
                color={getStatusInfo(table?.status).color}
                startContent={getStatusInfo(table?.status).icon}
                size="sm"
              >
                {getStatusInfo(table?.status).label}
              </Chip>
            </div>
          </div>

          <Divider />

          {/* Nuevo estado */}
          <div>
            <Select
              label="Nuevo Estado"
              placeholder="Selecciona el nuevo estado"
              selectedKeys={formData.status ? [formData.status] : []}
              onSelectionChange={(keys) => {
                const value = Array.from(keys)[0] || '';
                handleChange('status', value);
              }}
              isRequired
            >
              {validStatuses.map(status => {
                const info = getStatusInfo(status);
                return (
                  <SelectItem
                    key={status}
                    startContent={info.icon}
                    description={info.description}
                  >
                    {info.label}
                  </SelectItem>
                );
              })}
            </Select>
          </div>

          {/* Formulario de reserva */}
          {showReservationForm && (
            <>
              <Divider />
              
              <div>
                <h4 className="text-md font-semibold text-gray-900 mb-4">
                  Información de la Reserva
                </h4>

                <div className="space-y-4">
                  <DatePicker
                    label="Fecha de Reserva"
                    value={formData.reservationTime}
                    onChange={(value) => handleChange('reservationTime', value)}
                    isInvalid={!!errors.reservationTime}
                    errorMessage={errors.reservationTime}
                    minValue={parseDate(new Date().toISOString().split('T')[0])}
                    isRequired
                  />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Nombre del Cliente"
                      placeholder="Nombre completo"
                      startContent={<User size={20} />}
                      value={formData.customerName}
                      onChange={(e) => handleChange('customerName', e.target.value)}
                      isInvalid={!!errors.customerName}
                      errorMessage={errors.customerName}
                      isRequired
                    />

                    <Input
                      label="Número de Personas"
                      placeholder="Cantidad de comensales"
                      startContent={<Users size={20} />}
                      value={formData.partySize}
                      onChange={(e) => handleChange('partySize', e.target.value)}
                      isInvalid={!!errors.partySize}
                      errorMessage={errors.partySize}
                      type="number"
                      min="1"
                      max={table?.capacity}
                      description={`Capacidad máxima: ${table?.capacity} personas`}
                      isRequired
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      label="Teléfono"
                      placeholder="Número de contacto"
                      startContent={<Phone size={20} />}
                      value={formData.customerPhone}
                      onChange={(e) => handleChange('customerPhone', e.target.value)}
                      isInvalid={!!errors.customerPhone}
                      errorMessage={errors.customerPhone}
                      type="tel"
                    />

                    <Input
                      label="Email"
                      placeholder="Correo electrónico"
                      startContent={<Mail size={20} />}
                      value={formData.customerEmail}
                      onChange={(e) => handleChange('customerEmail', e.target.value)}
                      isInvalid={!!errors.customerEmail}
                      errorMessage={errors.customerEmail}
                      type="email"
                    />
                  </div>

                  <Textarea
                    label="Notas Adicionales"
                    placeholder="Observaciones especiales (opcional)"
                    value={formData.notes}
                    onChange={(e) => handleChange('notes', e.target.value)}
                    minRows={2}
                    maxRows={4}
                  />
                </div>
              </div>
            </>
          )}

          {/* Información actual para otros estados */}
          {!showReservationForm && table?.status === 'reservada' && (
            <>
              <Divider />
              <div className="bg-warning-50 p-4 rounded-lg">
                <h4 className="text-sm font-semibold text-warning-800 mb-2">
                  Reserva Actual
                </h4>
                <div className="space-y-1 text-sm text-warning-700">
                  <p><strong>Cliente:</strong> {table.reservationCustomer?.name}</p>
                  <p><strong>Fecha:</strong> {new Date(table.reservationTime).toLocaleString('es-ES')}</p>
                  <p><strong>Personas:</strong> {table.reservationCustomer?.partySize}</p>
                  {table.reservationCustomer?.phone && (
                    <p><strong>Teléfono:</strong> {table.reservationCustomer.phone}</p>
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
              Actualizar Estado
            </Button>
          </div>
        </form>
      </CardBody>
    </Card>
  );
};

export default TableStatusModal;
