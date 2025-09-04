import { useCallback } from "react";
import { useNavigate } from "react-router-dom";

export default function useNavigation() {
    const navigate = useNavigate();
    const navigateTo = useCallback((path) => {
        if (!path) return;
        navigate(path);
    }, [navigate]);

    const navigateBack = useCallback(() => {
        navigate(-1);
    }, [navigate]);

    return { navigateTo, navigateBack };
}