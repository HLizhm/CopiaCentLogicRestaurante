import { useState } from "react";
export default function useToggle() {
    const [isCollapsed, setCollapsed] = useState(false);

    const toggleSidebar = () => {
        setCollapsed(!isCollapsed);
    };

    return {
        isCollapsed,
        toggleSidebar
    };
}