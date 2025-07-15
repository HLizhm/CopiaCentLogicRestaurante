import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './paginas/LoginPage/LoginPage';
import Menu from './paginas/Menu/Menu.jsx';
import RegisterPage from './paginas/RegisterPage/RegisterPage'

const App = () => {
    return (
        <Router>
            <Routes>
                <Route path='/' element={<LoginPage />} />
                <Route path='/register' element={<RegisterPage />} />
                <Route path='/menu' element={<Menu />} />
            </Routes>
        </Router>
    )
}

export default App;