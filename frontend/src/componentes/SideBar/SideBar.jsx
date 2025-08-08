import { useSelector } from 'react-redux';
import { CustomLink } from '../CustomLink/CustomLink';
import {
  MdDomain,
  MdPersonalVideo,
  MdOutlineManageSearch,
  MdOutlineEdit,
  MdAirplay,
  MdOutlinePaid,
} from 'react-icons/md';
import {
  TbAlertCircle,
  TbChartInfographic,
  TbReportMoney,
  TbReportSearch,
} from 'react-icons/tb';
import { FaBook, FaMoneyBill } from 'react-icons/fa';
import { FaGear } from 'react-icons/fa6';
import {
  HiOutlineBookOpen,
  HiScissors,
} from 'react-icons/hi';
import './SideBar.css'

const getSideBarSections = (userRole) => {
  const commonSections = [
    {
      links: [
        { id: 'principal-page', text: 'Página Principal', icon: <MdDomain />, href: '/principal-page' },
        { id: 'tables', text: 'Mesas', icon: <MdAirplay />, href: '/tables-management-page' },
      ],
    },
  ];

  const roleSections = {
    owner: [
      {
        links: [
          { id: 'analytics', text: 'Análisis', icon: <TbChartInfographic />, href: '#'},
          { id: 'staff', text: 'Personal', icon: <MdPersonalVideo />, href:'/staff-management' },
          { id: 'restaurant-settings', text: 'Configuración', icon: <FaGear />, href:'#' },
          { id: 'subscription', text: 'Suscripción', icon: <FaGear />, href:'#' },
        ],
      },
      {
        links: [
          { id: 'orders-management', text: 'Gestión de Órdenes', icon: <MdOutlineManageSearch />, href:'#' },
          { id: 'menu-management', text: 'Gestión de Menú', icon: <FaBook />, href:'#' },
          { id: 'reports', text: 'Reportes', icon: <TbReportMoney />, href:'#' },
        ],
      },
    ],
    gerente: [
      {
        links: [
          { id: 'analytics', text: 'Análisis', icon: <TbChartInfographic />, href: '#' },
          { id: 'staff', text: 'Personal', icon: <MdPersonalVideo />, href: '#' },
          { id: 'restaurant-settings', text: 'Configuración', icon: <FaGear />, href: '#' },
        ],
      },
      {
        links: [
          { id: 'orders-management', text: 'Gestión de Órdenes', icon: <MdOutlineManageSearch />, href: '#' },
          { id: 'menu-management', text: 'Gestión de Menú', icon: <FaBook />, href: '#' },
          { id: 'reports', text: 'Reportes', icon: <TbReportMoney />, href: '#' },
        ],
      },
    ],
    mesero: [
      {
        links: [
          { id: 'take-order', text: 'Tomar Orden', icon: <MdOutlineEdit />, href: '/take-order' },
          { id: 'active-orders', text: 'Órdenes Activas', icon: <TbAlertCircle />, href: '#' },
          { id: 'orders-historial', text: 'Historial de Pedidos', icon: <HiOutlineBookOpen />, href: '#' },
        ],
      },
    ],
    cajero: [
      {
        links: [
          { id: 'billing', text: 'Facturación', icon: <FaMoneyBill />, href: '#' },
          { id: 'payments', text: 'Pagos', icon: <MdOutlinePaid />, href: '#' },
          { id: 'cash-count', text: 'Corte de Caja', icon: <HiScissors />, href: '#' },
          { id: 'daily-reports', text: 'Reportes Diarios', icon: <TbReportSearch />, href: '#' },
        ],
      },
    ],
  };

  return [...commonSections, ...(roleSections[userRole] || [])];
};

const SideBar = () => {
  const { user } = useSelector((state) => state.auth);
  const userRole = user?.role || 'mesero';
  const sideBarSections = getSideBarSections(userRole);

  return (
    <nav className='side-bar-container'>
      <section className='side-bar-top-section'>
        <ul className='section-links-list'>
          {sideBarSections.map(section => (
            section.links.map(link => (
              <li key={link.id}>
                <CustomLink key={'link-' + link.id} href={link.href} icon={link.icon} text={link.text} />
              </li>
            ))
          ))}
        </ul>
      </section>
      <div className='side-bar-bottom-section'>
        {user && (
          <div className='user-info'>
            <p className='user-name'>{user.name}</p>
            <p className='user-role'>{
              userRole === 'owner' ? 'Propietario' :
              userRole === 'gerente' ? 'Gerente' : 
              userRole === 'mesero' ? 'Mesero' : 
              userRole === 'cajero' ? 'Cajero' : 
              userRole.charAt(0).toUpperCase() + userRole.slice(1)
            }</p>
          </div>
        )}
      </div>
    </nav>
  )
}

export default SideBar;
