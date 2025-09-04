import { sidebarItems as menu } from "../../constants/sidebarItems";
import SidebarHeader from "./SidebarHeader";
import SidebarNavigation from "./SidebarNavigation";


export default function Sidebar({ collapsed }) {

    return (
        <aside className="w-full min-h-screen flex flex-col shadow-2xl bg-[#5D6363]">
            <SidebarHeader />
            <nav className="flex-1 py-4 px-2 overflow-y-auto">
                <SidebarNavigation
                    isCollapsed={collapsed}
                    menuItems={menu}
                />
            </nav>
        </aside >
    );
}
