import { useSelector } from 'react-redux';
import { LoadingPage } from "../componentes/LoadingPage/LoadingPage";
import { isTokenExpired } from "../utils/auth";
import { useEffect, useState } from "react";
import { useLocation, Navigate } from 'react-router-dom';


const ProtectedRoute = ({ children }) => {

    const location = useLocation();

    const [loading, setLoading] = useState(true);

    const { isAuthenticated, token } = useSelector(state => state.auth);

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1000);
        return () => clearTimeout(timer);
    }, [isAuthenticated, token]);

    if (loading) {
        return <LoadingPage />
    }

    if (isAuthenticated && !isTokenExpired(token)) {
        return children;
    }
    return <Navigate to='/login' replace state={{ from: location }} />
}

export default ProtectedRoute;