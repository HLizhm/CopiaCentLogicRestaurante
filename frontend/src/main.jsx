import { StrictMode } from "react";
import { createRoot } from 'react-dom/client';
import { Provider } from "react-redux";
import store from "./stores/store";
import AppRouter from './routes/AppRouter.jsx';
import ErrorBoundary from './componentes/ErrorBoundary/ErrorBoundary';
import './styles/global.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <ErrorBoundary>
            <Provider store={store}>
                <AppRouter />
            </Provider>
        </ErrorBoundary>
    </StrictMode>
)