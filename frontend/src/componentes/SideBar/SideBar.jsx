import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../contexts/authContext.js';
import { clearDashboard } from '../../stores/dashboardStore';
import { useNavigate } from 'react-router-dom';
import { CustomLink } from '../CustomLink/CustomLink';
import './SideBar.css'

const getSideBarSections = (userRole) => {
  const commonSections = [
    {
      title: 'Navegación',
      links: [
        { id: 'dashboard', text: 'Panel Principal', icon: 'src/assets/icons/settings28x28.svg'},
      ],
    },
  ];

  const roleSections = {
    manager: [
      {
        title: 'Gestión',
        links: [
          { id: 'analytics', text: 'Análisis', icon: 'src/assets/icons/cash-count28x28.svg'},
          { id: 'staff', text: 'Personal', icon: 'src/assets/icons/settings28x28.svg'},
          { id: 'restaurant-settings', text: 'Configuración', icon: 'src/assets/icons/settings28x28.svg'},
        ],
      },
      {
        title: 'Operaciones',
        links: [
          { id: 'orders-management', text: 'Gestión de Órdenes', icon: 'src/assets/icons/notes28x28.svg'},
          { id: 'menu-management', text: 'Gestión de Menú', icon: 'src/assets/icons/search28x28.svg'},
          { id: 'reports', text: 'Reportes', icon: 'src/assets/icons/history28x28.svg'},
        ],
      },
    ],
    waiter: [
      {
        title: 'Mesero',
        links: [
          { id: 'take-order', text: 'Tomar Orden', icon: 'src/assets/icons/notes28x28.svg'},
          { id: 'active-orders', text: 'Órdenes Activas', icon: 'src/assets/icons/search28x28.svg'},
          { id: 'my-tables', text: 'Mis Mesas', icon: 'src/assets/icons/settings28x28.svg'},
          { id: 'orders-historial', text: 'Historial de Pedidos', icon: 'src/assets/icons/history28x28.svg'},
        ],
      },
    ],
    cashier: [
      {
        title: 'Caja',
        links: [
          { id: 'billing', text: 'Facturación', icon: 'src/assets/icons/notes28x28.svg'},
          { id: 'payments', text: 'Pagos', icon: 'src/assets/icons/cash-count28x28.svg'},
          { id: 'cash-count', text: 'Corte de Caja', icon: 'src/assets/icons/cash-count28x28.svg'},
          { id: 'daily-reports', text: 'Reportes Diarios', icon: 'src/assets/icons/history28x28.svg'},
        ],
      },
    ],
  };

  return [...commonSections, ...(roleSections[userRole] || [])];
};

const SideBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const userRole = user?.role || 'waiter';
  const sideBarSections = getSideBarSections(userRole);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearDashboard());
    navigate('/');
  };

  return (
    <nav className='side-bar-container'>
      <h3 className='side-bar-title title'>CentLogic Restaurant</h3>
      {user && (
        <div className='user-info'>
          <p className='user-name'>{user.name}</p>
          <p className='user-role'>{userRole === 'manager' ? 'Gerente' : userRole === 'waiter' ? 'Mesero' : userRole === 'cashier' ? 'Cajero' : userRole.charAt(0).toUpperCase() + userRole.slice(1)}</p>
        </div>
      )}
      {sideBarSections.map(section => (
        <section key={section.title} className='side-bar-section'>
          <h4 className='section-title'>{section.title}</h4>
          <ul className='section-links-list'>
            {section.links.map(link => (
            <li key={link.id}>
              <CustomLink href='#' icon={link.icon} text={link.text} />
            </li>
            ))}
          </ul>
        </section>
      ))}
      <div className='logout-section'>
        <button onClick={handleLogout} className='logout-button'>
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </nav>
  )
}

export default SideBar;
