import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HeroUIProvider } from '@heroui/react'
import { BrowserRouter } from 'react-router-dom'
import { AuthProvider } from './contexts/authContext.jsx'
import { MenuProvider } from './contexts/menuContext.jsx'
import { OrderProvider } from './contexts/orderContext.jsx'
import { TableProvider } from './contexts/tableContext.jsx'
import AppRoutes from './routes/AppRoutes.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <HeroUIProvider>
    <StrictMode>
      <BrowserRouter>
        <AuthProvider>
          <MenuProvider>
            <OrderProvider>
              <TableProvider>
                <AppRoutes />
              </TableProvider>
            </OrderProvider>
          </MenuProvider>
        </AuthProvider>
      </BrowserRouter>
    </StrictMode>
  </HeroUIProvider>,
)
