import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";

export default function DashboardLayout() {
    const [isCollapsed, setIsCollapsed] = useState(false);

    const toggleSidebar = () => {
        setIsCollapsed(!isCollapsed);
    };

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <div className={`${isCollapsed ? 'w-20' : 'w-72'} transition-all duration-300 ease-in-out`}>
                <Sidebar isCollapsed={isCollapsed} />
            </div>
            
            {/* Main content area */}
            <div className="flex-1 flex flex-col min-h-screen">
                {/* Navbar */}
                <Navbar 
                    isCollapsed={isCollapsed} 
                    onToggleSidebar={toggleSidebar}
                />
                
                {/* Page content - React Router Outlet */}
                <main className="flex-1 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}