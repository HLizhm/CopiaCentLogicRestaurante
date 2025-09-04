import { useNavigate, useHref } from "react-router-dom";
import { HeroUIProvider } from '@heroui/react'
import AppRoutes from "./routes/AppRoutes";
export default function App() {
    const navigate = useNavigate();
    const href = useHref;
    return (
        <HeroUIProvider navigate={navigate} useHref={href}>
            <AppRoutes />
        </HeroUIProvider>
    )
}
