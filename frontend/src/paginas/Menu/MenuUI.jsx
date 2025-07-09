import { NavLink } from '../../componentes/NavLink/NavLink';
import SideBar from '../../componentes/SideBar/SideBar';
import './MenuUI.css';

const categories = [
    {
        category: 'Principal',
        items: [],
    },
    {
        category: 'Comidas',
        items: [],
    },
    {
        category: 'Bebidas',
        items: [],
    }
]

const MenuUI = () => {
    return (
        <div className='container'>
            <SideBar />
            <main className='menu-container'>
                <header className='menu-header'>
                    <nav className='menu-header-nav'>
                        <ul className='header-nav-list'>
                            {categories.map(item => (
                                <li className='header-nav-list-item' key={item.category}>
                                    <NavLink text={item.category} colors='reverse'/>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </header>
                <div className='menu-display' />
            </main>
        </div>
    );
}

export default MenuUI;