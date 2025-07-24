import './DashboardCard.css';

const DashboardCard = ({ title, value, icon, subtitle, children }) => {
  return (
    <div className="dashboard-card">
      <div className="card-header">
        <div className="card-title-section">
          <h3 className="card-title">{title}</h3>
          {subtitle && <p className="card-subtitle">{subtitle}</p>}
        </div>
        {icon && <img src={icon} alt={title} className="card-icon" />}
      </div>
      <div className="card-content">
        {value && <div className="card-value">{value}</div>}
        {children}
      </div>
    </div>
  );
};

export default DashboardCard;
