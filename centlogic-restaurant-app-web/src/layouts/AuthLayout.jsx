import { Outlet } from "react-router-dom";
import WelcomeSection from "../components/WelcomeSection";
export default function AuthLayout() {

    return (
        <div className="flex h-screen min-h-screen">
            <WelcomeSection />
            <Outlet />
        </div >
    )
}