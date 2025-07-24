import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchDashboard } from '../../stores/dashboardStore';
import DashboardLayout from '../../componentes/DashboardLayout/DashboardLayout';
import DashboardCard from '../../componentes/DashboardCard/DashboardCard';
import Chart from '../../componentes/Chart/Chart';
import { LoadingSpinner } from '../../componentes/LoadingSpinner/LoadingSpinner';
import './ManagerDashboard.css';

const ManagerDashboard = () => {
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { dashboardData, isLoading, error } = useSelector((state) => state.dashboard);
  const [selectedPeriod, setSelectedPeriod] = useState('Este Mes');

  useEffect(() => {
    if (token) {
      dispatch(fetchDashboard(token));
    }
  }, [dispatch, token]);

  if (isLoading) {
    return (
      <DashboardLayout title="Panel del Gerente">
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
          <LoadingSpinner />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout title="Panel del Gerente">
        <div className="error-message">
          Error al cargar los datos: {error}
        </div>
      </DashboardLayout>
    );
  }

  if (!dashboardData) {
    return (
      <DashboardLayout title="Panel del Gerente">
        <div>No hay datos disponibles</div>
      </DashboardLayout>
    );
  }

  const { restaurant, todayStats, managerData } = dashboardData;

  // Prepare chart data for revenue trend
  const chartData = managerData?.analytics?.dailyRevenue ? 
    managerData.analytics.dailyRevenue.slice(-7).map((item, index) => ({
      label: new Date(item.date).getDate().toString(),
      value: item.revenue || 0
    })) : [];

  // Calculate growth percentages
  const monthGrowth = "+20%";
  const salesGrowth = "+33%";
  const productsGrowth = "-8%";

  return (
    <DashboardLayout title={`(Logo)CentLogic Restaurant`}>
      {/* Header with period selector and search */}
      <div className="dashboard-header-controls">
        <div className="period-selector">
          {['Este Mes', 'Esta Semana', 'Este año', 'Desde el inicio'].map((period) => (
            <button
              key={period}
              className={`period-button ${selectedPeriod === period ? 'active' : ''}`}
              onClick={() => setSelectedPeriod(period)}
            >
              {period}
            </button>
          ))}
        </div>
        <div className="search-container">
          <input 
            type="text" 
            placeholder="Buscar..." 
            className="search-input"
            name="search"
          />
          <img src="/src/assets/icons/search28x28.svg" alt="Search" className="search-icon" />
        </div>
      </div>

      {/* Main metrics cards */}
      <div className="dashboard-section">
        <div className="dashboard-grid main-metrics">
          <DashboardCard
            title="Ingresos Mensuales"
            value={`$${todayStats.revenue.toLocaleString()}.90`}
            subtitle={`${monthGrowth} mes sobre mes`}
          />
          <DashboardCard
            title="Ventas"
            value={todayStats.ordersCount.toLocaleString()}
            subtitle={`${salesGrowth} mes sobre mes`}
          />
          <DashboardCard
            title="Productos Vendidos"
            value={`${Math.floor(todayStats.ordersCount * 2.3).toLocaleString()}`}
            subtitle={`${productsGrowth} mes sobre mes`}
          />
        </div>
      </div>

      {/* Revenue Chart and Staff Section */}
      <div className="dashboard-section">
        <div className="dashboard-grid chart-section">
          <div className="chart-column">
            <Chart
              title="Titulo"
              data={chartData}
              type="line"
            />
          </div>
          <div className="staff-column">
            <DashboardCard title="Socios">
              <div className="staff-list">
                <div className="staff-member">
                  <div className="staff-avatar">
                    <div className="avatar-circle"></div>
                  </div>
                  <div className="staff-info">
                    <div className="staff-name">Helena (Mesero)</div>
                    <div className="staff-email">email@gringatafakedomain.net</div>
                  </div>
                </div>
                <div className="staff-member">
                  <div className="staff-avatar">
                    <div className="avatar-circle"></div>
                  </div>
                  <div className="staff-info">
                    <div className="staff-name">Oscar (Cocina)</div>
                    <div className="staff-email">email@gringatafakedomain.net</div>
                  </div>
                </div>
                <div className="staff-member">
                  <div className="staff-avatar">
                    <div className="avatar-circle"></div>
                  </div>
                  <div className="staff-info">
                    <div className="staff-name">Denis (Administrador)</div>
                    <div className="staff-email">email@gringatafakedomain.net</div>
                  </div>
                </div>
                <div className="staff-member">
                  <div className="staff-avatar">
                    <div className="avatar-circle"></div>
                  </div>
                  <div className="staff-info">
                    <div className="staff-name">Daniel Jay Park (Mesero)</div>
                    <div className="staff-email">email@gringatafakedomain.net</div>
                  </div>
                </div>
                <div className="staff-member">
                  <div className="staff-avatar">
                    <div className="avatar-circle"></div>
                  </div>
                  <div className="staff-info">
                    <div className="staff-name">Mark Rojas (Mesero)</div>
                    <div className="staff-email">email@gringatafakedomain.net</div>
                  </div>
                </div>
              </div>
            </DashboardCard>
          </div>
        </div>
      </div>

      {/* Orders and Reports Section */}
      <div className="dashboard-section">
        <div className="dashboard-grid bottom-section">
          <div className="orders-column">
            <DashboardCard title="Ultimas Ventas">
              {managerData?.recentOrders && managerData.recentOrders.length > 0 ? (
                <div className="orders-table">
                  <div className="orders-header">
                    <span>Orden</span>
                    <span>Total</span>
                  </div>
                  {managerData.recentOrders.map((order, index) => (
                    <div key={index} className="order-row">
                      <span>Orden {334 - index}</span>
                      <span>${order.total}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p>No hay órdenes recientes</p>
              )}
            </DashboardCard>
          </div>
          <div className="reports-column">
            <DashboardCard title="Reporte">
              <div className="reports-chart">
                <div className="chart-bars">
                  {[65, 45, 50, 40, 35, 70, 60, 65, 55, 45, 40, 25].map((height, index) => (
                    <div 
                      key={index} 
                      className="chart-bar" 
                      style={{ height: `${height}%` }}
                    ></div>
                  ))}
                </div>
              </div>
            </DashboardCard>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ManagerDashboard;
