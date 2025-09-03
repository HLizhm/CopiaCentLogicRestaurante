import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Button,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Input,
  Select,
  SelectItem,
  Checkbox,
  Link as HeroLink,
  Divider
} from '@heroui/react';
import {
  User,
  Mail,
  Lock,
  Phone,
  Building,
  MapPin,
  Eye,
  EyeOff
} from 'lucide-react';
import { useAuth } from '../../../contexts/authContext.jsx';

export default function Register() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    role: 'user',
    // Campos adicionales para dueños de restaurante
    restaurantName: '',
    restaurantAddress: '',
    acceptTerms: false
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};

    // Validaciones básicas
    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'El email no es válido';
    }

    if (!formData.password) {
      newErrors.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'El teléfono es requerido';
    }

    // Validaciones adicionales para dueños de restaurante
    if (formData.role === 'owner') {
      if (!formData.restaurantName.trim()) {
        newErrors.restaurantName = 'El nombre del restaurante es requerido';
      }
      if (!formData.restaurantAddress.trim()) {
        newErrors.restaurantAddress = 'La dirección del restaurante es requerida';
      }
    }

    if (!formData.acceptTerms) {
      newErrors.acceptTerms = 'Debes aceptar los términos y condiciones';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    // Limpiar error al empezar a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleRoleChange = (selectedKeys) => {
    const role = Array.from(selectedKeys)[0];
    setFormData(prev => ({
      ...prev,
      role,
      // Limpiar campos de restaurante si cambia a usuario normal
      ...(role === 'user' && {
        restaurantName: '',
        restaurantAddress: ''
      })
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      // Preparar datos según el tipo de registro
      const registrationData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        phone: formData.phone,
        role: formData.role
      };

      // Agregar datos del restaurante si es necesario
      if (formData.role === 'owner') {
        registrationData.restaurantName = formData.restaurantName;
        registrationData.restaurantAddress = formData.restaurantAddress;
      }

      await register(registrationData);
      
      // Redirigir según el rol
      if (formData.role === 'owner') {
        navigate('/dashboard/menu');
      } else {
        navigate('/dashboard');
      }
    } catch (error) {
      console.error('Error en registro:', error);
      setErrors({
        submit: error.message || 'Error al registrar usuario'
      });
    }
  };

  const roleOptions = [
    { key: 'user', label: 'Cliente' },
    { key: 'owner', label: 'Dueño de Restaurante' }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-red-50 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center pb-2">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-800">
              Crear Cuenta
            </h1>
            <p className="text-gray-600 text-sm">
              Únete a CentLogic Restaurant
            </p>
          </div>
        </CardHeader>

        <CardBody className="gap-4">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Selector de tipo de usuario */}
            <Select
              label="Tipo de cuenta"
              placeholder="Selecciona el tipo de cuenta"
              selectedKeys={new Set([formData.role])}
              onSelectionChange={handleRoleChange}
              startContent={<Building className="w-4 h-4" />}
              isRequired
            >
              {roleOptions.map((option) => (
                <SelectItem key={option.key} value={option.key}>
                  {option.label}
                </SelectItem>
              ))}
            </Select>

            {/* Información personal */}
            <Input
              name="name"
              label="Nombre completo"
              placeholder="Ingresa tu nombre completo"
              value={formData.name}
              onChange={handleInputChange}
              startContent={<User className="w-4 h-4" />}
              isRequired
              isInvalid={!!errors.name}
              errorMessage={errors.name}
            />

            <Input
              name="email"
              type="email"
              label="Correo electrónico"
              placeholder="correo@ejemplo.com"
              value={formData.email}
              onChange={handleInputChange}
              startContent={<Mail className="w-4 h-4" />}
              isRequired
              isInvalid={!!errors.email}
              errorMessage={errors.email}
            />

            <Input
              name="phone"
              label="Teléfono"
              placeholder="Ingresa tu número de teléfono"
              value={formData.phone}
              onChange={handleInputChange}
              startContent={<Phone className="w-4 h-4" />}
              isRequired
              isInvalid={!!errors.phone}
              errorMessage={errors.phone}
            />

            {/* Campos específicos para dueños de restaurante */}
            {formData.role === 'owner' && (
              <>
                <Divider className="my-2" />
                <p className="text-sm text-gray-600 font-medium">
                  Información del Restaurante
                </p>
                
                <Input
                  name="restaurantName"
                  label="Nombre del restaurante"
                  placeholder="Nombre de tu restaurante"
                  value={formData.restaurantName}
                  onChange={handleInputChange}
                  startContent={<Building className="w-4 h-4" />}
                  isRequired
                  isInvalid={!!errors.restaurantName}
                  errorMessage={errors.restaurantName}
                />

                <Input
                  name="restaurantAddress"
                  label="Dirección del restaurante"
                  placeholder="Dirección completa"
                  value={formData.restaurantAddress}
                  onChange={handleInputChange}
                  startContent={<MapPin className="w-4 h-4" />}
                  isRequired
                  isInvalid={!!errors.restaurantAddress}
                  errorMessage={errors.restaurantAddress}
                />
              </>
            )}

            {/* Contraseñas */}
            <Divider className="my-2" />
            
            <Input
              name="password"
              type={showPassword ? "text" : "password"}
              label="Contraseña"
              placeholder="Crea una contraseña segura"
              value={formData.password}
              onChange={handleInputChange}
              startContent={<Lock className="w-4 h-4" />}
              endContent={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="focus:outline-none"
                >
                  {showPassword ? 
                    <EyeOff className="w-4 h-4 text-gray-400" /> : 
                    <Eye className="w-4 h-4 text-gray-400" />
                  }
                </button>
              }
              isRequired
              isInvalid={!!errors.password}
              errorMessage={errors.password}
            />

            <Input
              name="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              label="Confirmar contraseña"
              placeholder="Repite tu contraseña"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              startContent={<Lock className="w-4 h-4" />}
              endContent={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="focus:outline-none"
                >
                  {showConfirmPassword ? 
                    <EyeOff className="w-4 h-4 text-gray-400" /> : 
                    <Eye className="w-4 h-4 text-gray-400" />
                  }
                </button>
              }
              isRequired
              isInvalid={!!errors.confirmPassword}
              errorMessage={errors.confirmPassword}
            />

            {/* Términos y condiciones */}
            <Checkbox
              name="acceptTerms"
              isSelected={formData.acceptTerms}
              onChange={handleInputChange}
              isInvalid={!!errors.acceptTerms}
              size="sm"
            >
              <span className="text-sm">
                Acepto los{' '}
                <HeroLink href="#" size="sm" color="primary">
                  términos y condiciones
                </HeroLink>
                {' '}y la{' '}
                <HeroLink href="#" size="sm" color="primary">
                  política de privacidad
                </HeroLink>
              </span>
            </Checkbox>
            
            {errors.acceptTerms && (
              <p className="text-red-500 text-xs">{errors.acceptTerms}</p>
            )}

            {/* Error de envío */}
            {errors.submit && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-red-600 text-sm">{errors.submit}</p>
              </div>
            )}

            {/* Botón de registro */}
            <Button
              type="submit"
              color="primary"
              size="lg"
              isLoading={loading}
              className="bg-orange-500 hover:bg-orange-600"
            >
              {loading ? 'Creando cuenta...' : 'Crear cuenta'}
            </Button>
          </form>
        </CardBody>

        <CardFooter className="justify-center">
          <p className="text-sm text-gray-600">
            ¿Ya tienes una cuenta?{' '}
            <Link to="/auth/login" className="text-orange-500 hover:text-orange-600 font-medium">
              Inicia sesión
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
