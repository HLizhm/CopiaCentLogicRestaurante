import React from 'react';
import MenuUI from './paginas/Menu/MenuUI';
import store from './stores';
import { Provider } from 'react-redux';
import LoginPage from './paginas/LoginPage/LoginPage';

const App = () => {
    return (
        <Provider store={store}>
            <LoginPage />
        </Provider>
    )
}

export default App;