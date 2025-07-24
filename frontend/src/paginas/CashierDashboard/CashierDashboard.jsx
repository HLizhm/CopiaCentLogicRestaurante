import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDashboard } from '../../stores/dashboardStore';
import DashboardLayout from '../../componentes/DashboardLayout/DashboardLayout';
import DashboardCard from '../../componentes/DashboardCard/DashboardCard';
import { LoadingSpinner } from '../../componentes/LoadingSpinner/LoadingSpinner';
import './CashierDashboard.css';

const CashierDashboard = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { dashboardData, isLoading, error } = useSelector((state) => state.dashboard);
  const [selectedFilter, setSelectedFilter] = useState('Todas');

  useEffect(() => {
    if (token) {
      dispatch(fetchDashboard(token));
    }
  }, [dispatch, token]);

  if (isLoading) {
    return (
      <DashboardLayout title="Panel del Cajero">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
          <LoadingSpinner />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout title="Panel del Cajero">
        <div className="error-message">
          Error al cargar los datos: {error}
        </div>
      </DashboardLayout>
    );
  }

  if (!dashboardData) {
    return (
      <DashboardLayout title="Panel del Cajero">
        <div>No hay datos disponibles</div>
      </DashboardLayout>
    );
  }

  const { restaurant, todayStats, cashierData } = dashboardData;

  return (
    <DashboardLayout title="Panel de Caja">
      {/* Header with filter selector and search */}
      <div className="dashboard-header-controls">
        <div className="filter-selector">
          {['Todas', 'Pendientes', 'Completadas', 'Canceladas'].map((filter) => (
            <button
              key={filter}
              className={`filter-button ${selectedFilter === filter ? 'active' : ''}`}
              onClick={() => setSelectedFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="search-container">
          <input 
            type="text" 
            placeholder="Buscar orden..." 
            className="search-input"
          />
          <img src="/src/assets/icons/search28x28.svg" alt="Search" className="search-icon" />
        </div>
      </div>

      {/* Sales Summary */}
      <div className="dashboard-section">
        <div className="dashboard-grid cashier-stats">
          <DashboardCard
            title="Ingresos del Día"
            value={`$${cashierData?.todayRevenue?.toLocaleString() || 0}`}
            subtitle="Total recaudado hoy"
          />
          <DashboardCard
            title="Órdenes Procesadas"
            value={todayStats.ordersCount}
            subtitle="Transacciones completadas"
          />
          <DashboardCard
            title="Pendientes de Pago"
            value={todayStats.pendingOrders}
            subtitle="Esperando facturación"
          />
          <DashboardCard
            title="Promedio por Venta"
            value={`$${todayStats.ordersCount > 0 ? Math.round(cashierData?.todayRevenue / todayStats.ordersCount) : 0}`}
            subtitle="Ticket promedio"
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="dashboard-section">
        <div className="dashboard-grid cashier-main">
          {/* Pending Orders */}
          <div className="orders-section">
            <DashboardCard title="Órdenes Pendientes de Pago">
              <div className="orders-queue">
                {cashierData?.unpaidOrders && cashierData.unpaidOrders.length > 0 ? (
                  cashierData.unpaidOrders.map((order, index) => (
                    <div key={index} className="order-card">
                      <div className="order-header">
                        <span className="order-id">Orden #{334 - index}</span>
                        <span className="order-total">${order.total}</span>
                      </div>
                      <div className="order-details">
                        <div className="order-info">
                          <span className="table-info">Mesa {order.tableNumber || 'N/A'}</span>
                          <span className="order-time">
                            {new Date(order.createdAt).toLocaleTimeString()}
                          </span>
                        </div>
                        <div className="order-status">
                          <span className={`status-badge ${order.status}`}>
                            {order.status === 'completed' ? 'Listo para cobrar' : order.status}
                          </span>
                        </div>
                      </div>
                      <div className="order-actions">
                        <button className="action-btn secondary">Ver Detalles</button>
                        <button className="action-btn primary">Procesar Pago</button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <img src="/src/assets/icons/cash-count28x28.svg" alt="" className="empty-icon" />
                    <p>No hay órdenes pendientes de pago</p>
                  </div>
                )}
              </div>
            </DashboardCard>
          </div>

          {/* Quick Actions & Tools */}
          <div className="tools-section">
            <DashboardCard title="Herramientas de Caja">
              <div className="cashier-tools">
                <button className="tool-button">
                  <img src="/src/assets/icons/cash-count28x28.svg" alt="" />
                  <span>Corte de Caja</span>
                </button>
                <button className="tool-button">
                  <img src="/src/assets/icons/notes28x28.svg" alt="" />
                  <span>Nueva Factura</span>
                </button>
                <button className="tool-button">
                  <img src="/src/assets/icons/history28x28.svg" alt="" />
                  <span>Historial Ventas</span>
                </button>
                <button className="tool-button">
                  <img src="/src/assets/icons/settings28x28.svg" alt="" />
                  <span>Configuración</span>
                </button>
              </div>
            </DashboardCard>

            <DashboardCard title="Resumen de Caja">
              <div className="cash-summary">
                <div className="summary-item">
                  <span className="summary-label">Efectivo</span>
                  <span className="summary-value">${Math.round(cashierData?.todayRevenue * 0.6 || 0)}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Tarjeta</span>
                  <span className="summary-value">${Math.round(cashierData?.todayRevenue * 0.35 || 0)}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Transferencia</span>
                  <span className="summary-value">${Math.round(cashierData?.todayRevenue * 0.05 || 0)}</span>
                </div>
                <div className="summary-item total">
                  <span className="summary-label">Total del Día</span>
                  <span className="summary-value">${cashierData?.todayRevenue || 0}</span>
                </div>
              </div>
            </DashboardCard>

            <DashboardCard title="Estado del Restaurante">
              <div className="restaurant-status">
                <div className="status-item">
                  <span className="status-label">Mesas Ocupadas</span>
                  <span className="status-value">{restaurant.occupiedTables}/{restaurant.tablesCount}</span>
                </div>
                <div className="status-item">
                  <span className="status-label">Ocupación</span>
                  <span className="status-value">
                    {Math.round((restaurant.occupiedTables / restaurant.tablesCount) * 100)}%
                  </span>
                </div>
              </div>
            </DashboardCard>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="dashboard-section">
        <DashboardCard title="Transacciones Recientes">
          <div className="transactions-table">
            <div className="table-header">
              <span>Hora</span>
              <span>Mesa</span>
              <span>Método de Pago</span>
              <span>Total</span>
              <span>Estado</span>
            </div>
            {[...Array(8)].map((_, index) => (
              <div key={index} className="table-row">
                <span>{new Date(Date.now() - index * 30 * 60000).toLocaleTimeString()}</span>
                <span>Mesa {Math.floor(Math.random() * 15) + 1}</span>
                <span>{['Efectivo', 'Tarjeta', 'Transferencia'][Math.floor(Math.random() * 3)]}</span>
                <span>${(Math.random() * 100 + 20).toFixed(2)}</span>
                <span className="status-badge completed">Completado</span>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>
    </DashboardLayout>
  );
};

export default CashierDashboard;
