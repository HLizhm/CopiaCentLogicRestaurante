import { useState, useEffect } from 'react';
import { CustomLink } from '../../componentes/CustomLink/CustomLink';
import { logout } from '../../contexts/authContext';
import { CustomButton } from '../../componentes/CustomButton/CustomButton';
import DashboardLayout from '../../componentes/DashboardLayout/DashboardLayout';
import { RestaurantCreationForm } from '../../componentes/RestaurantCreationForm';
import { LoadingScreen } from '../../componentes/LoadingScreen/LoadingScreen';
import { restaurantService } from '../../services/restaurantService';
import { useDispatch, useSelector } from 'react-redux';
import { 
    FiUser, 
    FiDollarSign,
    FiTable,
    FiSettings,
    FiDatabase,
    
} from 'react-icons/fi';
import {
    TfiAlarmClock
} from 'react-icons/tfi'
import { MdOutlineCancel } from 'react-icons/md';
import './PrincipalPage.css';

const PrincipalPage = () => {
    const dispatch = useDispatch();
    const { user } = useSelector(state => state.auth);
    const [restaurantStatus, setRestaurantStatus] = useState({
        loading: true,
        hasRestaurant: false,
        error: null
    });
    const [creatingRestaurant, setCreatingRestaurant] = useState(false);

    useEffect(() => {
        checkRestaurantStatus();
    }, []);

    const checkRestaurantStatus = async () => {
        try {
            const result = await restaurantService.checkRestaurant();
            setRestaurantStatus({
                loading: false,
                hasRestaurant: result.hasRestaurant,
                error: null
            });
        } catch (error) {
            setRestaurantStatus({
                loading: false,
                hasRestaurant: false,
                error: error.message
            });
        }
    };

    const handleCreateRestaurant = async (restaurantData) => {
        setCreatingRestaurant(true);
        try {
            await restaurantService.createRestaurant(restaurantData);
            // Refresh restaurant status
            await checkRestaurantStatus();
        } catch (error) {
            throw error; // Let the form handle the error
        } finally {
            setCreatingRestaurant(false);
        }
    };

    const handleLogout = () => {
        dispatch(logout());
    };

    // Show loading screen while checking restaurant status
    if (restaurantStatus.loading) {
        return <LoadingScreen />;
    }

    // Show restaurant creation form if no restaurant exists and user is manager
    if (!restaurantStatus.hasRestaurant && user?.role === 'gerente') {
        return (
            <DashboardLayout title="Configuración Inicial">
                <RestaurantCreationForm
                    onSubmit={handleCreateRestaurant}
                    isLoading={creatingRestaurant}
                    error={restaurantStatus.error}
                />
            </DashboardLayout>
        );
    }

    // Show error message if user is not a manager and no restaurant exists
    if (!restaurantStatus.hasRestaurant && user?.role !== 'gerente') {
        return (
            <DashboardLayout title="Panel Principal">
                <div className="principal-page">
                    <div className="no-restaurant-message">
                        <h2>Restaurante no configurado</h2>
                        <p>Contacta al administrador para configurar el restaurante.</p>
                        <CustomButton 
                            text='CERRAR SESIÓN'
                            action={handleLogout}
                            icon={<MdOutlineCancel />} 
                        />
                    </div>
                </div>
            </DashboardLayout>
        );
    }

    // Show main dashboard if restaurant exists
    return (
        <DashboardLayout title="Panel Principal">
            <div className='principal-page'>
                <div className='principal-page__background'></div>
                <div className='principal-page__grid'>
                    <div className='principal-page__link-container'>
                        <CustomLink text='ADMINISTRADOR' icon={<FiUser />} />
                    </div>
                    <div className='principal-page__link-container'>
                        <CustomLink text='VENTA' icon={<FiDollarSign />} />
                    </div>
                    <div className='principal-page__link-container'>
                        <CustomLink text='INVENTARIOS' icon={<FiTable />} />
                    </div>
                    <div className='principal-page__link-container'>
                        <CustomLink text='CONFIGURACIÓN' icon={<FiSettings />} />
                    </div>
                    <div className='principal-page__link-container'>
                        <CustomLink text='ABRIR/CERRAR TURNO' icon={<TfiAlarmClock />} />
                    </div>
                    <div className='principal-page__link-container'>
                        <CustomLink text='INGRESOS' icon={<FiDatabase />} />
                    </div>
                    <div className='principal-page__link-container'>
                        <CustomButton 
                            text='CERRAR SESIÓN'
                            action={handleLogout}
                            icon={<MdOutlineCancel />} 
                        />
                    </div>
                </div>
            </div>
        </DashboardLayout>
    )
}

export default PrincipalPage;
