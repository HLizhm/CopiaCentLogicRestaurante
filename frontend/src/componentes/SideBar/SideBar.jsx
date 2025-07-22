import { CustomLink } from '../CustomLink/CustomLink';
import './SideBar.css'

const sideBarSections = [
    {
        title: 'Mesero',
        links: [
            { id: 'take-order', text: 'Tomar orden', icon: 'src/assets/icons/notes28x28.svg'},
            { id: 'active-orders', text: 'Ordenes activas', icon: 'src/assets/icons/search28x28.svg'},
            { id: 'orders-historial', text: 'Historial de pedidos', icon: 'src/assets/icons/history28x28.svg'},
        ],
    },
    {
        title: 'Final',
        links: [
            { id: 'cash-count', text: 'Corte de caja', icon: 'src/assets/icons/cash-count28x28.svg'},
            { id: 'settings', text: 'Configuración', icon: 'src/assets/icons/settings28x28.svg'},
        ],
    },
];

const SideBar = () => {
    return (
        <nav className='side-bar-container'>
            <h4 className='side-bar-title title'>CentLogic Restaurant</h4>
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
        </nav>
    )
}

export default SideBar;