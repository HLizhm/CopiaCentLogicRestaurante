import { Button, Form, Input, Card, CardBody, Image, Checkbox } from "@heroui/react";
import { Lock, Mail } from "lucide-react";

export default function Login() {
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
                        <Form className="space-y-6">
                            <Input
                                isRequired
                                type="email"
                                label="Correo electrónico"
                                placeholder="correo@ejemplo.com"
                                errorMessage="El correo es requerido"
                                variant="bordered"
                                className="text-sm"
                                startContent={<Mail size={16} />}
                            />
                            <Input
                                isRequired
                                type="password"
                                label="Contraseña"
                                placeholder="********"
                                errorMessage="La contraseña es requerida"
                                variant="bordered"
                                className="text-sm"
                                startContent={<Lock size={1} />}
                            />
                            <div className="text-right">
                                <Checkbox defaultChecked color="default" size="md">Recuérdeme</Checkbox>
                            </div>
                            <Button
                                type="submit"
                                className="w-full bg-gray-700 text-white font-semibold py-6 text-base rounded-xl hover:bg-gray-800 transition-colors"
                                size="lg"
                            >
                                Inicia sesión
                            </Button>
                        </Form>
                    </CardBody>
                </Card>
            </div>
        </div>
    )
}