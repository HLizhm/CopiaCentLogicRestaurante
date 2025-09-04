import { DatePicker, Form, Input, Button } from "@heroui/react";
import AuthContainer from "./AuthContainer";
import AuthFooter from "./AuthFooter";
import TermsConditions from "./TermsConditions";
export default function RegisterForm() {
    return (
        <section className="w-full max-w-2xl justify-center m-auto">
            <AuthContainer
                title="Regístrate para una experiencia deliciosa"
                subtitle="Ingresa los siguientes datos para crear tu cuenta"
            >
                <Form className="space-y-2">
                    <Input
                        isRequired
                        type="text"
                        label="Nombre"
                        placeholder="Ejemplo: Juan"
                        errorMessage="El nombre es requerido"
                        variant="flat"
                        className="text-sm"
                    />
                    <Input
                        isRequired
                        type="text"
                        label="Apellidos"
                        placeholder="Ejemplo: Pérez Hernández"
                        errorMessage="Los apellidos son requeridos"
                        variant="flat"
                        className="text-sm"
                    />
                    <Input
                        isRequired
                        type="email"
                        label="Correo electrónico"
                        placeholder="correo@ejemplo.com"
                        errorMessage="El correo es requerido"
                        variant="flat"
                        className="text-sm"
                    />
                    <Input
                        isRequired
                        type="tel"
                        label="Teléfono"
                        placeholder="Ejemplo: 998-999-999"
                        errorMessage="El teléfono es requerido"
                        variant="flat"
                        className="text-sm"
                    />
                    <Input
                        isRequired
                        type="password"
                        label="Contraseña"
                        placeholder="********"
                        errorMessage="La contraseña es requerida"
                        variant="flat"
                        className="text-sm"
                    />
                    <Input
                        isRequired
                        type="password"
                        label="Confirmar contraseña"
                        placeholder="********"
                        errorMessage="La contraseña es requerida"
                        variant="flat"
                        className="text-sm"
                    />
                    <DatePicker
                        label="Fecha de nacimiento"
                    />
                    <Button
                        type="submit"
                        className="w-full mt-2 bg-[#5D6363] text-[#9ED48F] font-bold text-xl rounded-xl hover:bg-gray-800 transition-colors"
                        size="lg"
                    >
                        Inicia sesión
                    </Button>
                    <AuthFooter
                        text="¿Ya tienes una cuenta?"
                        linkText="Inicia sesión"
                        linkTo="/auth/login"
                    />
                </Form>
            </AuthContainer>
            <TermsConditions
                className="text-[#5D6363] text-sm"
                linkTo="#"
            />
        </section>
    )
}