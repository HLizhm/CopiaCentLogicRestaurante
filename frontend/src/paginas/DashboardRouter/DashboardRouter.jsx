import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import ManagerDashboard from '../ManagerDashboard/ManagerDashboard';
import WaiterDashboard from '../WaiterDashboard/WaiterDashboard';
import CashierDashboard from '../CashierDashboard/CashierDashboard';

const DashboardRouter = () => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  switch (user?.role) {
    case 'manager':
      return <ManagerDashboard />;
    case 'waiter':
      return <WaiterDashboard />;
    case 'cashier':
      return <CashierDashboard />;
    default:
      return <Navigate to="/" replace />;
  }
};

export default DashboardRouter;
