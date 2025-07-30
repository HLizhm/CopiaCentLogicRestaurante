import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDashboard } from '../../stores/dashboardStore';
import DashboardLayout from '../../componentes/DashboardLayout/DashboardLayout';
import DashboardCard from '../../componentes/DashboardCard/DashboardCard';
import { LoadingSpinner } from '../../componentes/LoadingSpinner/LoadingSpinner';
import './WaiterDashboard.css';

const WaiterDashboard = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { dashboardData, isLoading, error } = useSelector((state) => state.dashboard);
  const [selectedView, setSelectedView] = useState('Resumen');

  useEffect(() => {
    if (token) {
      dispatch(fetchDashboard(token));
    }
  }, [dispatch, token]);

  if (isLoading) {
    return (
      <DashboardLayout title="Panel del Mesero">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
          <LoadingSpinner />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout title="Panel del Mesero">
        <div className="error-message">
          Error al cargar los datos: {error}
        </div>
      </DashboardLayout>
    );
  }

  if (!dashboardData) {
    return (
      <DashboardLayout title="Panel del Mesero">
        <div>No hay datos disponibles</div>
      </DashboardLayout>
    );
  }

  const { restaurant, todayStats, waiterData } = dashboardData;

  return (
    <DashboardLayout title="Panel del Mesero">
      {/* Header with view selector and search */}
      <div className="dashboard-header-controls">
        <div className="view-selector">
          {['Resumen', 'Mis Mesas', 'Órdenes Activas', 'Menú'].map((view) => (
            <button
              key={view}
              className={`view-button ${selectedView === view ? 'active' : ''}`}
              onClick={() => setSelectedView(view)}
            >
              {view}
            </button>
          ))}
        </div>
        <div className="search-container">
          <input
            type="text"
            placeholder="Buscar mesa..."
            className="search-input"
          />
          <img src="/src/assets/icons/search28x28.svg" alt="Search" className="search-icon" />
        </div>
      </div>

      {/* Quick Stats */}
      <div className="dashboard-section">
        <div className="dashboard-grid waiter-stats">
          <DashboardCard
            title="Órdenes Pendientes"
            value={todayStats.pendingOrders}
            subtitle="Requieren atención inmediata"
          />
          <DashboardCard
            title="Mis Mesas Activas"
            value={waiterData?.myTables?.filter(t => t.status === 'ocupada').length || 0}
            subtitle="Mesas bajo mi responsabilidad"
          />
          <DashboardCard
            title="Mesas Disponibles"
            value={waiterData?.availableTables?.length || 0}
            subtitle="Listas para asignar"
          />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="dashboard-section">
        <div className="dashboard-grid waiter-main">
          {/* My Tables Section */}
          <div className="tables-section">
            <DashboardCard title="Mis Mesas Asignadas">
              <div className="tables-grid">
                {waiterData?.myTables && waiterData.myTables.length > 0 ? (
                  waiterData.myTables.map((table) => (
                    <div key={table._id} className={`table-card ${table.status}`}>
                      <div className="table-number">Mesa {table.number}</div>
                      <div className="table-status-badge">
                        {table.status === 'ocupada' ? 'Ocupada' : 'Disponible'}
                      </div>
                      <div className="table-capacity">{table.capacity} personas</div>
                      <div className="table-actions">
                        <button className="table-action-btn">Ver Orden</button>
                        {table.status === 'ocupada' && (
                          <button className="table-action-btn primary">Atender</button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-state">
                    <p>No tienes mesas asignadas actualmente</p>
                  </div>
                )}
              </div>
            </DashboardCard>
          </div>

          {/* Quick Actions & Info */}
          <div className="actions-section">
            <DashboardCard title="Acciones Rápidas">
              <div className="quick-actions">
                <button className="action-button">
                  <img src="/src/assets/icons/notes28x28.svg" alt="" />
                  Nueva Orden
                </button>
                <button className="action-button">
                  <img src="/src/assets/icons/search28x28.svg" alt="" />
                  Buscar Mesa
                </button>
                <button className="action-button">
                  <img src="/src/assets/icons/settings28x28.svg" alt="" />
                  Ver Menú
                </button>
                <button className="action-button">
                  <img src="/src/assets/icons/history28x28.svg" alt="" />
                  Historial
                </button>
              </div>
            </DashboardCard>
          </div>
        </div>
      </div>

      {/* Available Tables Section */}
      <div className="dashboard-section">
        <div className="dashboard-grid tables-main">
          <DashboardCard title="Mesas Disponibles para Asignar">
            <div className="available-tables-grid">
              {waiterData?.availableTables && waiterData.availableTables.length > 0 ? (
                waiterData.availableTables.map((table) => (
                  <div key={table._id} className="available-table-card">
                    <div className="table-info">
                      <span className="table-number">Mesa {table.number}</span>
                      <span className="table-capacity">{table.capacity} personas</span>
                    </div>
                    <button className="assign-button">Asignar</button>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <p>No hay mesas disponibles en este momento</p>
                </div>
              )}
            </div>
          </DashboardCard>
          <DashboardCard title="Estado del Restaurante">
            <div className="restaurant-stats">
              <div className="stat-item">
                <span className="stat-label">Ocupación Total</span>
                <span className="stat-value">{restaurant.occupiedTables}/{restaurant.tablesCount}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Porcentaje</span>
                <span className="stat-value">
                  {Math.round((restaurant.occupiedTables / restaurant.tablesCount) * 100)}%
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Órdenes Hoy</span>
                <span className="stat-value">{todayStats.ordersCount}</span>
              </div>
            </div>
          </DashboardCard>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default WaiterDashboard;
