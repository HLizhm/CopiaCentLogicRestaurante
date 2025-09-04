import { Button } from "@heroui/react";
import { RotateCcw, Home, ChefHat, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Forbidden(){
    const navigate = useNavigate();

    const handleGoBack = () => {
        navigate(-1);
    };

    const handleGoHome = () => {
        navigate('/');
    };

    return(
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 relative">
            {/* Ícono principal con contexto de restaurante */}
            <div className="relative mb-12">
                {/* Monitor con cara triste */}
                <div className="relative">
                    {/* Pantalla del monitor */}
                    <div className="w-32 h-24 bg-gray-100 border-4 border-indigo-600 rounded-lg flex flex-col items-center justify-center relative">
                        {/* Barra superior del navegador */}
                        <div className="absolute top-2 left-2 right-2 h-2 bg-gray-300 rounded flex space-x-1">
                            <div className="w-1 h-1 bg-red-400 rounded-full"></div>
                            <div className="w-1 h-1 bg-yellow-400 rounded-full"></div>
                            <div className="w-1 h-1 bg-green-400 rounded-full"></div>
                        </div>
                        
                        {/* Cara triste */}
                        <div className="mt-2 flex flex-col items-center">
                            <div className="flex space-x-2 mb-1">
                                <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                                <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                            </div>
                            <div className="w-6 h-2 border-b-2 border-indigo-600 rounded-full transform rotate-180"></div>
                        </div>
                    </div>
                    
                    {/* Base del monitor */}
                    <div className="w-16 h-4 bg-indigo-600 mx-auto mt-1 rounded-b"></div>
                    <div className="w-24 h-2 bg-indigo-600 mx-auto mt-1 rounded"></div>
                </div>

                {/* Ícono de chef flotante */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
                    <ChefHat className="w-6 h-6 text-white" />
                </div>

                {/* Líneas de señal */}
                <div className="absolute -top-6 -left-8">
                    <div className="flex space-x-1">
                        <div className="w-1 h-4 bg-indigo-400 rounded animate-pulse"></div>
                        <div className="w-1 h-6 bg-indigo-400 rounded animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-1 h-8 bg-indigo-400 rounded animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                </div>
            </div>

            {/* Código de error */}
            <h1 className="text-8xl font-bold text-indigo-600 mb-4 tracking-wider">403</h1>
            
            {/* Título principal */}
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                Acceso Restringido al Sistema
            </h2>
            
            {/* Descripción del problema */}
            <div className="text-center text-gray-600 mb-12 max-w-md space-y-2">
                <p className="text-lg font-medium">
                    No tienes permisos para acceder a esta funcionalidad.
                </p>
                <p className="text-base">
                    Esta área está reservada para usuarios con roles específicos en el restaurante.
                </p>
            </div>

            {/* Información contextual */}
            <div className="bg-orange-50 border-l-4 border-orange-400 p-4 mb-12 max-w-md">
                <div className="flex items-start space-x-3">
                    <Clock className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    <div>
                        <h3 className="font-semibold text-orange-800 mb-1">
                            ¿Necesitas acceso?
                        </h3>
                        <p className="text-sm text-orange-700">
                            Contacta al administrador del restaurante para solicitar los permisos necesarios.
                        </p>
                    </div>
                </div>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                    onClick={handleGoBack}
                    variant="bordered"
                    className="border-2 border-gray-400 hover:border-indigo-500 text-gray-700 hover:text-indigo-600 font-semibold px-8 py-3 transition-colors"
                    startContent={<RotateCcw size={20} />}
                >
                    Regresar
                </Button>
                
                <Button
                    onClick={handleGoHome}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 transition-colors"
                    startContent={<Home size={20} />}
                >
                    Ir al Dashboard
                </Button>
            </div>

            {/* Información de soporte */}
            <div className="absolute bottom-8 text-center">
                <p className="text-sm text-gray-500">
                    ¿Problemas técnicos? Contacta soporte: 
                    <span className="font-medium text-indigo-600 ml-1 cursor-pointer hover:underline">
                        soporte@centlogic.com
                    </span>
                </p>
            </div>
        </div>
    )
}