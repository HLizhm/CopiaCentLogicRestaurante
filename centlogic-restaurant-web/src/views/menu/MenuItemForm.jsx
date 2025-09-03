import { useState, useEffect } from 'react';
import {
  Button,
  Card,
  CardBody,
  CardHeader,
  Input,
  Textarea,
  Select,
  SelectItem,
  Form,
  Switch,
  Divider
} from "@heroui/react";
import {
  Save,
  X,
  DollarSign,
  Clock,
  FileText,
  Tag,
  ChefHat
} from "lucide-react";
import { useMenu } from "../../contexts/menuContext.jsx";
import { useNavigate, useParams } from "react-router-dom";

export default function MenuItemForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { createMenuItem, updateMenuItem, utils, loading, error, clearError } = useMenu();
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    basePrice: '',
    category: '',
    preparationTime: '15',
    isAvailable: true
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isEditing = Boolean(id);

  // Cargar datos del elemento si estamos editando
  useEffect(() => {
    if (isEditing && id) {
      // Aquí cargaríamos los datos del elemento específico
      // Por ahora dejamos el formulario vacío para nuevos elementos
    }
  }, [id, isEditing]);

  // Limpiar errores cuando cambian los datos
  useEffect(() => {
    if (error) clearError();
  }, [formData, clearError, error]);

  // Manejar cambios en el formulario
  const handleInputChange = (field) => (value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Limpiar error específico del campo
    if (formErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  // Validar formulario
  const validateForm = () => {
    const validation = utils.validateMenuItem({
      ...formData,
      basePrice: parseFloat(formData.basePrice) || 0,
      preparationTime: parseInt(formData.preparationTime) || 15
    });

    if (!validation.isValid) {
      const errors = {};
      validation.errors.forEach(error => {
        if (error.includes('nombre')) errors.name = error;
        if (error.includes('precio')) errors.basePrice = error;
        if (error.includes('categoría')) errors.category = error;
        if (error.includes('descripción')) errors.description = error;
        if (error.includes('preparación')) errors.preparationTime = error;
      });
      setFormErrors(errors);
      return false;
    }

    setFormErrors({});
    return true;
  };

  // Manejar envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm() || isSubmitting) return;

    setIsSubmitting(true);

    try {
      const menuItemData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        basePrice: parseFloat(formData.basePrice),
        category: formData.category,
        preparationTime: parseInt(formData.preparationTime),
        isAvailable: formData.isAvailable
      };

      let response;
      if (isEditing) {
        response = await updateMenuItem(id, menuItemData);
      } else {
        response = await createMenuItem(menuItemData);
      }

      if (response.status === 'success') {
        navigate('/menu-management');
      }
    } catch (error) {
      console.error('Error al guardar elemento del menú:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Manejar cancelación
  const handleCancel = () => {
    navigate('/menu-management');
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">
          {isEditing ? 'Editar Elemento del Menú' : 'Nuevo Elemento del Menú'}
        </h1>
        <p className="text-gray-600 mt-1">
          {isEditing 
            ? 'Modifica los datos del elemento del menú'
            : 'Completa la información para agregar un nuevo elemento al menú'
          }
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <ChefHat size={20} />
            <span className="font-semibold">Información del Elemento</span>
          </div>
        </CardHeader>
        <CardBody>
          <Form className="space-y-6" onSubmit={handleSubmit}>
            {/* Mensajes de error global */}
            {error && (
              <div className="p-3 bg-danger-50 border border-danger-200 rounded-lg">
                <p className="text-danger-700 text-sm">{error}</p>
              </div>
            )}

            {/* Información básica */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                <FileText size={16} />
                Información Básica
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  isRequired
                  type="text"
                  label="NOMBRE DEL ELEMENTO"
                  placeholder="Ej: Hamburguesa Clásica"
                  value={formData.name}
                  onValueChange={handleInputChange('name')}
                  variant="bordered"
                  startContent={<Tag size={16} className="text-gray-400" />}
                  isDisabled={isSubmitting}
                  isInvalid={!!formErrors.name}
                  errorMessage={formErrors.name}
                  maxLength={100}
                />

                <Select
                  isRequired
                  label="CATEGORÍA"
                  placeholder="Selecciona una categoría"
                  selectedKeys={formData.category ? [formData.category] : []}
                  onSelectionChange={(keys) => {
                    const category = Array.from(keys)[0] || '';
                    handleInputChange('category')(category);
                  }}
                  variant="bordered"
                  isDisabled={isSubmitting}
                  isInvalid={!!formErrors.category}
                  errorMessage={formErrors.category}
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
              </div>

              <Textarea
                label="DESCRIPCIÓN"
                placeholder="Describe el elemento del menú (opcional)"
                value={formData.description}
                onValueChange={handleInputChange('description')}
                variant="bordered"
                isDisabled={isSubmitting}
                isInvalid={!!formErrors.description}
                errorMessage={formErrors.description}
                maxLength={500}
                minRows={3}
                maxRows={5}
              />
            </div>

            <Divider />

            {/* Configuración de precios y tiempo */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-700 flex items-center gap-2">
                <DollarSign size={16} />
                Precios y Tiempo
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  isRequired
                  type="number"
                  label="PRECIO BASE"
                  placeholder="0"
                  value={formData.basePrice}
                  onValueChange={handleInputChange('basePrice')}
                  variant="bordered"
                  startContent={<DollarSign size={16} className="text-gray-400" />}
                  endContent="COP"
                  isDisabled={isSubmitting}
                  isInvalid={!!formErrors.basePrice}
                  errorMessage={formErrors.basePrice}
                  min="0"
                  step="100"
                />

                <Input
                  type="number"
                  label="TIEMPO DE PREPARACIÓN"
                  placeholder="15"
                  value={formData.preparationTime}
                  onValueChange={handleInputChange('preparationTime')}
                  variant="bordered"
                  startContent={<Clock size={16} className="text-gray-400" />}
                  endContent="min"
                  isDisabled={isSubmitting}
                  isInvalid={!!formErrors.preparationTime}
                  errorMessage={formErrors.preparationTime}
                  min="1"
                  step="1"
                />
              </div>
            </div>

            <Divider />

            {/* Configuración de disponibilidad */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-700">
                Disponibilidad
              </h3>
              
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium">Elemento disponible</p>
                  <p className="text-sm text-gray-600">
                    El elemento estará disponible para pedidos
                  </p>
                </div>
                <Switch
                  isSelected={formData.isAvailable}
                  onValueChange={handleInputChange('isAvailable')}
                  color="success"
                  size="lg"
                  isDisabled={isSubmitting}
                />
              </div>
            </div>

            <Divider />

            {/* Botones de acción */}
            <div className="flex justify-end gap-4 pt-4">
              <Button
                variant="light"
                onPress={handleCancel}
                isDisabled={isSubmitting}
                startContent={<X size={16} />}
              >
                Cancelar
              </Button>
              
              <Button
                type="submit"
                color="primary"
                className="bg-green-500 hover:bg-green-600"
                isLoading={isSubmitting}
                startContent={!isSubmitting && <Save size={16} />}
                isDisabled={
                  !formData.name || 
                  !formData.category || 
                  !formData.basePrice ||
                  Object.keys(formErrors).length > 0
                }
              >
                {isSubmitting 
                  ? (isEditing ? 'Actualizando...' : 'Guardando...') 
                  : (isEditing ? 'Actualizar Elemento' : 'Guardar Elemento')
                }
              </Button>
            </div>
          </Form>
        </CardBody>
      </Card>
    </div>
  );
}
