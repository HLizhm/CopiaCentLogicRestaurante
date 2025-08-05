import { useState, useEffect } from 'react';
import { CustomLink } from '../../componentes/CustomLink/CustomLink';
import { logout } from '../../contexts/authContext';
import { CustomButton } from '../../componentes/CustomButton/CustomButton';
import DashboardLayout from '../../componentes/DashboardLayout/DashboardLayout';
import { LoadingScreen } from '../../componentes/LoadingScreen/LoadingScreen';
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
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Esperamos un momento para mostrar la transición de carga
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000);

        return () => clearTimeout(timer);
    }, []);

    const handleLogout = () => {
        dispatch(logout());
    };

    // Mostrar pantalla de carga
    if (isLoading) {
        return <LoadingScreen />;
    }

    // Mostrar dashboard principal 
    // (asumimos que todos los usuarios autenticados tienen un restaurante configurado)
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
