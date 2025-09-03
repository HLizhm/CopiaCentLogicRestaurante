import React from 'react';
import {
  Card,
  CardBody,
  CardFooter,
  Chip,
  Button,
  Tooltip,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem
} from '@heroui/react';
import {
  Users,
  MapPin,
  Clock,
  MoreVertical,
  Edit,
  Trash2,
  Settings,
  CheckCircle,
  AlertCircle,
  User
} from 'lucide-react';

const TableCard = ({ 
  table, 
  canManage, 
  canUpdateStatus, 
  onEdit, 
  onStatusChange, 
  onDelete 
}) => {
  // Obtener color del estado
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

  // Obtener icono del estado
  const getStatusIcon = (status) => {
    const icons = {
      disponible: <CheckCircle size={16} />,
      ocupada: <Users size={16} />,
      reservada: <Clock size={16} />,
      mantenimiento: <Settings size={16} />
    };
    return icons[status] || <AlertCircle size={16} />;
  };

  // Obtener texto de ubicación
  const getLocationText = (location) => {
    const texts = {
      interior: 'Interior',
      exterior: 'Exterior',
      privado: 'Privado'
    };
    return texts[location] || location;
  };

  // Formatear fecha de reserva
  const formatReservationTime = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Card 
      className={`
        transition-all duration-200 hover:shadow-lg
        ${table.status === 'ocupada' ? 'border-l-4 border-l-danger' : ''}
        ${table.status === 'reservada' ? 'border-l-4 border-l-warning' : ''}
        ${table.status === 'disponible' ? 'border-l-4 border-l-success' : ''}
        ${table.status === 'mantenimiento' ? 'border-l-4 border-l-default-400' : ''}
      `}
    >
      <CardBody className="p-4">
        {/* Header con número y acciones */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold text-gray-900">
              Mesa {table.number}
            </h3>
            <Chip
              color={getStatusColor(table.status)}
              startContent={getStatusIcon(table.status)}
              size="sm"
              variant="flat"
            >
              {getStatusText(table.status)}
            </Chip>
          </div>

          {(canManage || canUpdateStatus) && (
            <Dropdown>
              <DropdownTrigger>
                <Button isIconOnly size="sm" variant="light">
                  <MoreVertical size={16} />
                </Button>
              </DropdownTrigger>
              <DropdownMenu aria-label="Acciones de mesa">
                {canUpdateStatus && (
                  <DropdownItem
                    key="status"
                    startContent={<Settings size={16} />}
                    onPress={() => onStatusChange(table)}
                  >
                    Cambiar Estado
                  </DropdownItem>
                )}
                {canManage && (
                  <>
                    <DropdownItem
                      key="edit"
                      startContent={<Edit size={16} />}
                      onPress={() => onEdit(table)}
                    >
                      Editar
                    </DropdownItem>
                    <DropdownItem
                      key="delete"
                      className="text-danger"
                      color="danger"
                      startContent={<Trash2 size={16} />}
                      onPress={() => onDelete(table)}
                    >
                      Eliminar
                    </DropdownItem>
                  </>
                )}
              </DropdownMenu>
            </Dropdown>
          )}
        </div>

        {/* Información de la mesa */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users size={16} />
            <span>Capacidad: {table.capacity} personas</span>
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-600">
            <MapPin size={16} />
            <span>Ubicación: {getLocationText(table.location)}</span>
          </div>

          {/* Información específica según el estado */}
          {table.status === 'ocupada' && table.currentOrder && (
            <div className="p-2 bg-danger-50 rounded-lg mt-3">
              <p className="text-sm text-danger-800 font-medium">
                Orden activa: #{table.currentOrder.orderNumber || 'N/A'}
              </p>
            </div>
          )}

          {table.status === 'reservada' && table.reservationTime && (
            <div className="p-2 bg-warning-50 rounded-lg mt-3">
              <p className="text-sm text-warning-800 font-medium">
                Reserva: {formatReservationTime(table.reservationTime)}
              </p>
              {table.reservationCustomer?.name && (
                <div className="flex items-center gap-1 mt-1">
                  <User size={14} />
                  <span className="text-xs text-warning-700">
                    {table.reservationCustomer.name}
                    {table.reservationCustomer.partySize && 
                      ` (${table.reservationCustomer.partySize} personas)`
                    }
                  </span>
                </div>
              )}
            </div>
          )}

          {table.status === 'disponible' && (
            <div className="p-2 bg-success-50 rounded-lg mt-3">
              <p className="text-sm text-success-800 font-medium">
                Lista para asignar
              </p>
            </div>
          )}

          {table.status === 'mantenimiento' && (
            <div className="p-2 bg-default-100 rounded-lg mt-3">
              <p className="text-sm text-default-700 font-medium">
                Fuera de servicio
              </p>
            </div>
          )}
        </div>
      </CardBody>

      {/* Footer con acciones rápidas */}
      {canUpdateStatus && (
        <CardFooter className="pt-0 px-4 pb-4">
          <div className="flex gap-2 w-full">
            {table.status === 'disponible' && (
              <>
                <Tooltip content="Marcar como ocupada">
                  <Button
                    size="sm"
                    color="danger"
                    variant="flat"
                    onPress={() => onStatusChange(table)}
                    className="flex-1"
                  >
                    Ocupar
                  </Button>
                </Tooltip>
                <Tooltip content="Crear reserva">
                  <Button
                    size="sm"
                    color="warning"
                    variant="flat"
                    onPress={() => onStatusChange(table)}
                    className="flex-1"
                  >
                    Reservar
                  </Button>
                </Tooltip>
              </>
            )}

            {table.status === 'ocupada' && (
              <Tooltip content="Liberar mesa">
                <Button
                  size="sm"
                  color="success"
                  variant="flat"
                  onPress={() => onStatusChange(table)}
                  className="w-full"
                >
                  Liberar
                </Button>
              </Tooltip>
            )}

            {table.status === 'reservada' && (
              <>
                <Tooltip content="Marcar como ocupada">
                  <Button
                    size="sm"
                    color="danger"
                    variant="flat"
                    onPress={() => onStatusChange(table)}
                    className="flex-1"
                  >
                    Ocupar
                  </Button>
                </Tooltip>
                <Tooltip content="Cancelar reserva">
                  <Button
                    size="sm"
                    color="default"
                    variant="flat"
                    onPress={() => onStatusChange(table)}
                    className="flex-1"
                  >
                    Cancelar
                  </Button>
                </Tooltip>
              </>
            )}

            {table.status === 'mantenimiento' && (
              <Tooltip content="Regresar a servicio">
                <Button
                  size="sm"
                  color="success"
                  variant="flat"
                  onPress={() => onStatusChange(table)}
                  className="w-full"
                >
                  Activar
                </Button>
              </Tooltip>
            )}
          </div>
        </CardFooter>
      )}
    </Card>
  );
};

export default TableCard;
