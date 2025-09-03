import { Button, Form, Input, Card, CardBody, Image, Checkbox } from "@heroui/react";
import { Lock, Mail, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../../contexts/authContext.jsx";

export default function Login() {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const { login, error, clearError } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    
    // Obtener la ruta de origen o redirigir al menú principal
    const from = location.state?.from?.pathname || '/menu';

    const handleInputChange = (field) => (value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
        // Limpiar errores al escribir
        if (error) {
            clearError();
        }
    };

    const togglePasswordVisibility = () => {
        setIsPasswordVisible(!isPasswordVisible);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (isSubmitting) return;
        
        setIsSubmitting(true);
        
        try {
            await login(formData);
            
            // Guardar preferencia de recordar usuario
            if (rememberMe) {
                localStorage.setItem('rememberEmail', formData.email);
            } else {
                localStorage.removeItem('rememberEmail');
            }
            
            // Redirigir a la página solicitada o al menú
            navigate(from, { replace: true });
        } catch (error) {
            console.error('Error en login:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    // Cargar email recordado al montar el componente
    useState(() => {
        const rememberedEmail = localStorage.getItem('rememberEmail');
        if (rememberedEmail) {
            setFormData(prev => ({
                ...prev,
                email: rememberedEmail
            }));
            setRememberMe(true);
        }
    }, []);

    return (
        <div className="min-h-screen flex">
            {/* Columna izquierda - Imagen de bienvenida */}
            <div className="flex-1 relative hidden lg:flex items-center justify-center bg-gradient-to-br from-orange-400 to-pink-400">
                <div className="text-center text-white p-8 max-w-md">
                    <div className="mb-8">
                        <Image
                            src="https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
                            alt="Delicious food"
                            className="w-80 h-80 object-cover rounded-3xl mb-6 shadow-2xl"
                        />
                    </div>
                    <div className="space-y-4">
                        <h1 className="text-4xl font-bold">¡REGÍSTRATE Y</h1>
                        <h2 className="text-4xl font-bold">DALE SABOR A TU</h2>
                        <h2 className="text-4xl font-bold">DÍA!</h2>
                        <Button
                            className="bg-green-500 text-white font-semibold px-8 py-6 text-lg rounded-2xl hover:bg-green-600 transition-colors"
                            size="lg"
                            onPress={() => navigate('/auth/register')}
                        >
                            Regístrate
                        </Button>
                    </div>
                </div>
            </div>

            {/* Columna derecha - Formulario de login */}
            <div className="flex-1 flex items-center justify-center bg-gray-50 p-8">
                <Card className="w-full max-w-md shadow-xl">
                    <CardBody className="p-8">
                        <div className="text-center mb-8">
                            <h2 className="text-2xl font-bold text-gray-800 mb-2">¡BIENVENIDO DE NUEVO!</h2>
                            <p className="text-gray-600">INGRESA A TU CUENTA</p>
                        </div>
                        <Form className="space-y-6" onSubmit={handleSubmit}>
                            {error && (
                                <div className="p-3 bg-danger-50 border border-danger-200 rounded-lg">
                                    <p className="text-danger-700 text-sm">{error}</p>
                                </div>
                            )}
                            
                            <Input
                                isRequired
                                type="email"
                                label="Correo electrónico"
                                placeholder="correo@ejemplo.com"
                                value={formData.email}
                                onValueChange={handleInputChange('email')}
                                errorMessage="El correo es requerido"
                                variant="bordered"
                                className="text-sm"
                                startContent={<Mail size={16} />}
                                isDisabled={isSubmitting}
                            />
                            <Input
                                isRequired
                                type={isPasswordVisible ? "text" : "password"}
                                label="Contraseña"
                                placeholder="********"
                                value={formData.password}
                                onValueChange={handleInputChange('password')}
                                errorMessage="La contraseña es requerida"
                                variant="bordered"
                                className="text-sm"
                                startContent={<Lock size={16} />}
                                endContent={
                                    <button
                                        className="focus:outline-none"
                                        type="button"
                                        onClick={togglePasswordVisibility}
                                    >
                                        {isPasswordVisible ? (
                                            <EyeOff size={16} className="text-default-400" />
                                        ) : (
                                            <Eye size={16} className="text-default-400" />
                                        )}
                                    </button>
                                }
                                isDisabled={isSubmitting}
                            />
                            <div className="text-right">
                                <Checkbox 
                                    isSelected={rememberMe}
                                    onValueChange={setRememberMe}
                                    color="default" 
                                    size="md"
                                    isDisabled={isSubmitting}
                                >
                                    Recuérdeme
                                </Checkbox>
                            </div>
                            <Button
                                type="submit"
                                className="w-full bg-gray-700 text-white font-semibold py-6 text-base rounded-xl hover:bg-gray-800 transition-colors"
                                size="lg"
                                isLoading={isSubmitting}
                                isDisabled={!formData.email || !formData.password}
                            >
                                {isSubmitting ? 'Iniciando sesión...' : 'Inicia sesión'}
                            </Button>
                        </Form>
                    </CardBody>
                </Card>
            </div>
        </div>
    )
}