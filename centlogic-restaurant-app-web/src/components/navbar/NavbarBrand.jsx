import { Menu, X } from "lucide-react";
import ToggleButton from "../ToggleButton";
import NavBreadcrumb from "../NavBreadcrumb";
export default function NavbarBrand({ className, collapsed, onToggle }) {
    return (
        <div className={className}>
            <ToggleButton
                collapsed={collapsed}
                onToggle={onToggle}
                firstText={"Expandir menú"}
                secondText={"Contraer menú"}
                firstIcon={Menu}
                secondIcon={X}
            />
            <NavBreadcrumb
                className="hidden lg:flex items-center space-x-2 text-sm font-bold"
                path={["Panel", "Dashboard Principal"]}
            />
        </div>
    )
}