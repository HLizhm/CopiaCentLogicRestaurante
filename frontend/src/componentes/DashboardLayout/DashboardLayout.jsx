import SideBar from '../SideBar/SideBar';
import './DashboardLayout.css';

const DashboardLayout = ({ children, title }) => {
  return (
    <div className="dashboard-container">
      <SideBar />
      <main className="dashboard-main">
        <header className="dashboard-header">
          <h1 className="dashboard-title">{title}</h1>
        </header>
        <div className="dashboard-content">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
