import { Button } from "@heroui/react";
import { Search, Home, ChefHat, MapPin, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
    const navigate = useNavigate();

    const handleGoBack = () => {
        navigate(-1);
    };

    const handleGoHome = () => {
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 relative">
            {/* Ícono principal con contexto de búsqueda perdida */}
            <div className="relative mb-12">
                {/* Monitor con búsqueda vacía */}
                <div className="relative">
                    {/* Pantalla del monitor con búsqueda */}
                    <div className="w-32 h-24 bg-blue-50 border-4 border-blue-500 rounded-lg flex flex-col items-center justify-center relative">
                        {/* Barra superior del navegador */}
                        <div className="absolute top-2 left-2 right-2 h-2 bg-blue-200 rounded flex space-x-1">
                            <div className="w-1 h-1 bg-blue-500 rounded-full"></div>
                            <div className="w-1 h-1 bg-blue-400 rounded-full"></div>
                            <div className="w-1 h-1 bg-blue-600 rounded-full"></div>
                        </div>

                        {/* Cara de confusión */}
                        <div className="mt-2 flex flex-col items-center">
                            <div className="flex space-x-2 mb-1">
                                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                            </div>
                            <div className="w-4 h-1 bg-blue-600 rounded-full"></div>
                        </div>

                        {/* Ícono de búsqueda en la pantalla */}
                        <div className="absolute bottom-2 right-2">
                            <Search className="w-3 h-3 text-blue-400" />
                        </div>
                    </div>

                    {/* Base del monitor */}
                    <div className="w-16 h-4 bg-blue-500 mx-auto mt-1 rounded-b"></div>
                    <div className="w-24 h-2 bg-blue-500 mx-auto mt-1 rounded"></div>
                </div>

                {/* Ícono de chef con interrogación */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
                    <ChefHat className="w-6 h-6 text-white" />
                </div>

                {/* Ícono de ubicación perdida */}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center animate-pulse">
                    <MapPin className="w-3 h-3 text-white" />
                </div>

                {/* Líneas de búsqueda */}
                <div className="absolute -top-6 -left-8">
                    <div className="flex space-x-1">
                        <div className="w-1 h-4 bg-blue-400 rounded animate-pulse"></div>
                        <div className="w-1 h-6 bg-blue-500 rounded animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-1 h-8 bg-blue-600 rounded animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                </div>
            </div>

            {/* Código de error */}
            <h1 className="text-8xl font-bold text-blue-500 mb-4 tracking-wider">404</h1>

            {/* Título principal */}
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                Página No Encontrada
            </h2>

            {/* Descripción del problema */}
            <div className="text-center text-gray-600 mb-8 max-w-lg space-y-2">
                <p className="text-lg font-medium">
                    La página que buscas no existe en nuestro sistema de restaurante.
                </p>
                <p className="text-base">
                    Es posible que la URL haya cambiado o que la página haya sido movida a otra sección.
                </p>
            </div>

            {/* Información contextual */}
            <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mb-12 max-w-lg">
                <div className="flex items-start space-x-3">
                    <Search className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                        <h3 className="font-semibold text-blue-800 mb-1">
                            ¿Qué estabas buscando?
                        </h3>
                        <ul className="text-sm text-blue-700 space-y-1">
                            <li>• Información del menú del restaurante</li>
                            <li>• Panel de control de tu rol</li>
                            <li>• Reportes y estadísticas</li>
                            <li>• Configuración del sistema</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                    onClick={handleGoBack}
                    variant="bordered"
                    className="border-2 border-gray-400 hover:border-blue-500 text-gray-700 hover:text-blue-600 font-semibold px-8 py-3 transition-colors"
                    startContent={<ArrowLeft size={20} />}
                >
                    Regresar
                </Button>

                <Button
                    onClick={handleGoHome}
                    className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-8 py-3 transition-colors"
                    startContent={<Home size={20} />}
                >
                    Ir al Dashboard
                </Button>
            </div>

            {/* Información de soporte */}
            <div className="absolute bottom-8 text-center">
                <p className="text-sm text-gray-500">
                    ¿No encuentras lo que buscas? Contacta soporte:
                    <span className="font-medium text-blue-600 ml-1 cursor-pointer hover:underline">
                        soporte@centlogic.com
                    </span>
                </p>
            </div>
        </div>
    )
}
