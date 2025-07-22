import { CustomLink } from '../../componentes/CustomLink/CustomLink';
import SideBar from '../../componentes/SideBar/SideBar';
import {MenuBlock} from '../../componentes/MenuBlock/MenuBlock'
import './Menu.css';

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

const Menu = () => {
    return (
        <div className='container'>
            <SideBar />
            <main className='menu-container'>
                <header className='menu-header'>
                    <nav className='menu-header-nav'>
                        <ul className='header-nav-list'>
                            {categories.map(item => (
                                <li className='header-nav-list-item' key={categories.indexOf(item)}>
                                    <CustomLink text={item.category} colors='reverse'/>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </header>
                <div className='menu-display'>
                    {categories.map((item, index) => (
                        <MenuBlock key={index} category={item.category}/>
                    ))}
                </div>
            </main>
        </div>
    );
}

export default Menu;