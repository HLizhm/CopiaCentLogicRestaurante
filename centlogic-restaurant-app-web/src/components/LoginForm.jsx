import { Button, Form, Input, Checkbox } from "@heroui/react";
import { LockIcon, Mail } from "lucide-react";
import AuthContainer from "./AuthContainer";
import AuthFooter from "./AuthFooter";
import TermsConditions from "./TermsConditions";
export default function LoginForm() {
    return (
        <section className="w-full max-w-2xl justify-center m-auto">
            <AuthContainer 
                title="¡Bienvenido de nuevo!" subtitle="Ingresa a tu cuenta"
            >
                <Form className="space-y-2">
                    <Input
                        isRequired
                        type="email"
                        label="Correo electrónico"
                        placeholder="correo@ejemplo.com"
                        errorMessage="El correo es requerido"
                        variant="flat"
                        className="text-sm"
                        startContent={<Mail size={16} />}
                    />
                    <div className="space-y-4 flex flex-col w-full">
                        <Input
                            isRequired
                            type="password"
                            label="Contraseña"
                            placeholder="********"
                            errorMessage="La contraseña es requerida"
                            variant="flat"
                            className="text-sm"
                            startContent={<LockIcon size={16} />}
                        />
                        <Checkbox
                            defaultSelected
                            classNames={{
                                wrapper: "after:bg-[#9ED48F]",
                                label: "text-[#5D6363] text-sm",
                            }}
                            aria-label="Recordar sesión iniciada"
                        >
                            Recuérdeme
                        </Checkbox>
                        <Button
                            type="submit"
                            className="w-full mt-2 bg-[#5D6363] text-[#9ED48F] font-bold text-xl rounded-xl transition-colors"
                            size="lg"
                        >
                            Inicia sesión
                        </Button>
                        <AuthFooter
                            text="¿No tienes una cuenta?"
                            linkText="Regístrate"
                            linkTo="/auth/register"
                        />
                    </div>
                </Form>
            </AuthContainer>
            <TermsConditions
                className="text-[#5D6363] text-sm"
                linkTo="#"
            />
        </section>
    )
}