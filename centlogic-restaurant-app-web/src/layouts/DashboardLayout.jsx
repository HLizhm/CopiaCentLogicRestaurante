import { Outlet } from "react-router-dom";
import { useState } from "react";

import Sidebar from "../components/sidebar/Sidebar";
import Navbar from "../components/navbar/Navbar";
import HeaderLayout from "../components/HeaderLayout";


import useToggle from "../hooks/useToggle";

export default function DashboardLayout() {
    const { isCollapsed, toggleSidebar } = useToggle();
    const [header, setHeader] = useState(null);

    return (
        <div className="min-h-screen flex">
            <div className={`${isCollapsed ? 'w-20' : 'w-72'} transition-all duration-300 ease-in-out`}>
                <Sidebar collapsed={isCollapsed} />
            </div>
            <div className="flex-1 flex flex-col min-h-screen">
                <Navbar
                    collapsed={isCollapsed}
                    onToggleSidebar={toggleSidebar}
                />
                <main className="flex-1 overflow-auto">
                    {header && (
                        <HeaderLayout
                            header={header} />
                    )}
                    <Outlet context={{ setHeader }} />
                </main>
            </div>
        </div>
    );
}