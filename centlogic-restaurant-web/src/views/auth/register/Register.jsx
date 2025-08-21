import { Button, Form, Input, Card, CardBody, DatePicker } from "@heroui/react";
import { User, Mail, Lock, Calendar, Phone, Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function Register() {
    const [isVisible, setIsVisible] = useState(false);
    const [isConfirmVisible, setIsConfirmVisible] = useState(false);

    const toggleVisibility = () => setIsVisible(!isVisible);
    const toggleConfirmVisibility = () => setIsConfirmVisible(!isConfirmVisible);

    return (
        <div className="min-h-screen flex items-center justify-center bg-black/50 backdrop-blur-lg relative overflow-hidden">
            {/* Fondo difuminado de comida */}
            <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: "url('https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')",
                    filter: "blur(8px)",
                    transform: "scale(1.1)"
                }}
            />
            
            {/* Overlay oscuro */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Formulario de registro */}
            <Card className="w-full max-w-2xl mx-4 shadow-2xl relative z-10 bg-white/95 backdrop-blur-sm">
                <CardBody className="p-8">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-800 mb-2">INGRESA PARA UNA</h1>
                        <h2 className="text-3xl font-bold text-gray-800 mb-4">EXPERIENCIA DELICIOSA</h2>
                    </div>

                    <Form className="space-y-6">
                        {/* Primera fila - Nombre y Correo */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                isRequired
                                type="text"
                                label="NOMBRE"
                                placeholder="Nombre"
                                variant="bordered"
                                className="text-sm"
                                classNames={{
                                    inputWrapper: "border-2 border-green-300 hover:border-green-400 focus-within:border-green-500",
                                }}
                                startContent={<User size={16} className="text-gray-400" />}
                            />
                            <Input
                                isRequired
                                type="email"
                                label="CORREO ELECTRÓNICO"
                                placeholder="Correo electrónico"
                                variant="bordered"
                                className="text-sm"
                                classNames={{
                                    inputWrapper: "border-2 border-green-300 hover:border-green-400 focus-within:border-green-500",
                                }}
                                startContent={<Mail size={16} className="text-gray-400" />}
                            />
                        </div>

                        {/* Segunda fila - Apellidos y Contraseña */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                isRequired
                                type="text"
                                label="APELLIDOS"
                                placeholder="Apellidos"
                                variant="bordered"
                                className="text-sm"
                                classNames={{
                                    inputWrapper: "border-2 border-green-300 hover:border-green-400 focus-within:border-green-500",
                                }}
                                startContent={<User size={16} className="text-gray-400" />}
                            />
                            <Input
                                isRequired
                                type={isVisible ? "text" : "password"}
                                label="CONTRASEÑA"
                                placeholder="Contraseña"
                                variant="bordered"
                                className="text-sm"
                                classNames={{
                                    inputWrapper: "border-2 border-green-300 hover:border-green-400 focus-within:border-green-500",
                                }}
                                startContent={<Lock size={16} className="text-gray-400" />}
                                endContent={
                                    <button
                                        className="focus:outline-none"
                                        type="button"
                                        onClick={toggleVisibility}
                                    >
                                        {isVisible ? (
                                            <EyeOff size={16} className="text-gray-400" />
                                        ) : (
                                            <Eye size={16} className="text-gray-400" />
                                        )}
                                    </button>
                                }
                            />
                        </div>

                        {/* Tercera fila - Fecha de nacimiento y Confirmar contraseña */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                isRequired
                                type="date"
                                label="FECHA DE NACIMIENTO"
                                placeholder="Fecha de nacimiento"
                                variant="bordered"
                                className="text-sm"
                                classNames={{
                                    inputWrapper: "border-2 border-green-300 hover:border-green-400 focus-within:border-green-500",
                                }}
                                startContent={<Calendar size={16} className="text-gray-400" />}
                            />
                            <Input
                                isRequired
                                type={isConfirmVisible ? "text" : "password"}
                                label="CONFIRMAR CONTRASEÑA"
                                placeholder="Confirmar contraseña"
                                variant="bordered"
                                className="text-sm"
                                classNames={{
                                    inputWrapper: "border-2 border-green-300 hover:border-green-400 focus-within:border-green-500",
                                }}
                                startContent={<Lock size={16} className="text-gray-400" />}
                                endContent={
                                    <button
                                        className="focus:outline-none"
                                        type="button"
                                        onClick={toggleConfirmVisibility}
                                    >
                                        {isConfirmVisible ? (
                                            <EyeOff size={16} className="text-gray-400" />
                                        ) : (
                                            <Eye size={16} className="text-gray-400" />
                                        )}
                                    </button>
                                }
                            />
                        </div>

                        {/* Cuarta fila - Número telefónico */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Input
                                isRequired
                                type="tel"
                                label="NÚMERO TELEFÓNICO"
                                placeholder="Número telefónico"
                                variant="bordered"
                                className="text-sm"
                                classNames={{
                                    inputWrapper: "border-2 border-green-300 hover:border-green-400 focus-within:border-green-500",
                                }}
                                startContent={<Phone size={16} className="text-gray-400" />}
                            />
                        </div>

                        {/* Botón de registro */}
                        <div className="flex justify-end mt-8">
                            <Button
                                type="submit"
                                className="bg-green-400 hover:bg-green-500 text-white font-bold px-12 py-6 text-lg rounded-2xl transition-colors shadow-lg"
                                size="lg"
                            >
                                REGISTRAR
                            </Button>
                        </div>
                    </Form>
                </CardBody>
            </Card>
        </div>
    );
}
