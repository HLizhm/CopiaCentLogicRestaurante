import { Button } from "@heroui/react";
import { Monitor, RefreshCw, Home, ChefHat, Zap, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function InternalServer(){
    const navigate = useNavigate();
    const [isRefreshing, setIsRefreshing] = useState(false);

    const handleRefresh = () => {
        setIsRefreshing(true);
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    };

    const handleGoHome = () => {
        navigate('/');
    };

    return(
        <div className="min-h-screen bg-white flex flex-col items-center justify-center p-8 relative">
            {/* Ícono principal con contexto de restaurante y error de servidor */}
            <div className="relative mb-12">
                {/* Monitor con error técnico */}
                <div className="relative">
                    {/* Pantalla del monitor con efecto de error */}
                    <div className="w-32 h-24 bg-red-50 border-4 border-red-500 rounded-lg flex flex-col items-center justify-center relative">
                        {/* Barra superior del navegador con error */}
                        <div className="absolute top-2 left-2 right-2 h-2 bg-red-200 rounded flex space-x-1">
                            <div className="w-1 h-1 bg-red-500 rounded-full animate-pulse"></div>
                            <div className="w-1 h-1 bg-red-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                            <div className="w-1 h-1 bg-red-600 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                        
                        {/* Cara de error técnico */}
                        <div className="mt-2 flex flex-col items-center">
                            <div className="flex space-x-2 mb-1">
                                <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
                                <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse" style={{ animationDelay: '0.3s' }}></div>
                            </div>
                            <div className="w-6 h-2 border-b-2 border-red-600 rounded-full transform rotate-180"></div>
                        </div>
                        
                        {/* Efecto de chispas/error */}
                        <div className="absolute -top-1 -right-1">
                            <Zap className="w-3 h-3 text-red-500 animate-pulse" />
                        </div>
                    </div>
                    
                    {/* Base del monitor con efecto de error */}
                    <div className="w-16 h-4 bg-red-500 mx-auto mt-1 rounded-b"></div>
                    <div className="w-24 h-2 bg-red-500 mx-auto mt-1 rounded"></div>
                </div>

                {/* Ícono de chef con alerta */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center shadow-lg">
                    <ChefHat className="w-6 h-6 text-white" />
                </div>

                {/* Señal de alerta */}
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center animate-bounce">
                    <AlertTriangle className="w-3 h-3 text-white" />
                </div>

                {/* Líneas de señal de error */}
                <div className="absolute -top-6 -left-8">
                    <div className="flex space-x-1">
                        <div className="w-1 h-4 bg-red-400 rounded animate-pulse"></div>
                        <div className="w-1 h-6 bg-red-500 rounded animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-1 h-8 bg-red-600 rounded animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                </div>
            </div>

            {/* Código de error */}
            <h1 className="text-8xl font-bold text-red-500 mb-4 tracking-wider">500</h1>
            
            {/* Título principal */}
            <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                Error Interno del Servidor
            </h2>
            
            {/* Descripción del problema */}
            <div className="text-center text-gray-600 mb-12 max-w-lg space-y-2">
                <p className="text-lg font-medium">
                    Algo salió mal en nuestros sistemas del restaurante.
                </p>
                <p className="text-base">
                    Nuestro equipo técnico ha sido notificado automáticamente y está trabajando para resolver el problema.
                </p>
            </div>

            {/* Información contextual */}
            <div className="bg-red-50 border-l-4 border-red-400 p-4 mb-12 max-w-lg">
                <div className="flex items-start space-x-3">
                    <Zap className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <div>
                        <h3 className="font-semibold text-red-800 mb-1">
                            ¿Qué puedes hacer?
                        </h3>
                        <ul className="text-sm text-red-700 space-y-1">
                            <li>• Actualizar la página en unos minutos</li>
                            <li>• Verificar tu conexión a internet</li>
                            <li>• Contactar soporte si el problema persiste</li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                    onClick={handleRefresh}
                    variant="bordered"
                    className="border-2 border-red-400 hover:border-red-500 text-red-600 hover:text-red-700 font-semibold px-8 py-3 transition-colors"
                    startContent={<RefreshCw size={20} className={isRefreshing ? 'animate-spin' : ''} />}
                    disabled={isRefreshing}
                >
                    {isRefreshing ? 'Actualizando...' : 'Actualizar Página'}
                </Button>
                
                <Button
                    onClick={handleGoHome}
                    className="bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3 transition-colors"
                    startContent={<Home size={20} />}
                >
                    Ir al Dashboard
                </Button>
            </div>

            {/* Estado del sistema */}
            <div className="bg-gray-50 rounded-lg p-4 mb-8 text-center">
                <p className="text-sm text-gray-600 mb-2">
                    <span className="font-medium">Estado del Sistema:</span>
                    <span className="ml-2 inline-flex items-center">
                        <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2"></div>
                        Mantenimiento en proceso
                    </span>
                </p>
                <p className="text-xs text-gray-500">
                    Tiempo estimado de resolución: 5-10 minutos
                </p>
            </div>

            {/* Información de soporte */}
            <div className="absolute bottom-8 text-center">
                <p className="text-sm text-gray-500">
                    ¿Necesitas ayuda urgente? Contacta soporte técnico: 
                    <span className="font-medium text-red-600 ml-1 cursor-pointer hover:underline">
                        soporte@centlogic.com
                    </span>
                </p>
            </div>
        </div>
    )
}
