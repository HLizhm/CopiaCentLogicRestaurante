import './Chart.css';

const Chart = ({ data, title, type = 'line' }) => {
  if (!data || data.length === 0) {
    return (
      <div className="chart-container">
        <h3 className="chart-title">{title}</h3>
        <div className="chart-placeholder">
          <p>No hay datos disponibles para mostrar</p>
        </div>
      </div>
    );
  }

  // Simple line chart implementation
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue || 1;

  return (
    <div className="chart-container">
      <h3 className="chart-title">{title}</h3>
      <div className="chart-wrapper">
        <svg className="chart-svg" viewBox="0 0 400 200">
          <defs>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--accent-color)" stopOpacity="0.2"/>
              <stop offset="100%" stopColor="var(--accent-color)" stopOpacity="0"/>
            </linearGradient>
          </defs>
          
          {/* Grid lines */}
          {[0, 1, 2, 3, 4].map(i => (
            <line
              key={i}
              x1="40"
              y1={40 + (i * 30)}
              x2="380"
              y2={40 + (i * 30)}
              stroke="var(--accent-medium)"
              strokeWidth="1"
              opacity="0.3"
            />
          ))}
          
          {/* Chart line */}
          <polyline
            fill="none"
            stroke="var(--accent-color)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={data.map((point, index) => {
              const x = 40 + (index * (340 / (data.length - 1)));
              const y = 180 - ((point.value - minValue) / range) * 120;
              return `${x},${y}`;
            }).join(' ')}
          />
          
          {/* Area under curve */}
          <polygon
            fill="url(#chartGradient)"
            points={`${data.map((point, index) => {
              const x = 40 + (index * (340 / (data.length - 1)));
              const y = 180 - ((point.value - minValue) / range) * 120;
              return `${x},${y}`;
            }).join(' ')},380,180,40,180`}
          />
          
          {/* Data points */}
          {data.map((point, index) => {
            const x = 40 + (index * (340 / (data.length - 1)));
            const y = 180 - ((point.value - minValue) / range) * 120;
            return (
              <circle
                key={index}
                cx={x}
                cy={y}
                r="4"
                fill="var(--accent-color)"
                stroke="white"
                strokeWidth="2"
              />
            );
          })}
          
          {/* Y-axis labels */}
          {[0, 1, 2, 3, 4].map(i => {
            const value = maxValue - (i * (range / 4));
            return (
              <text
                key={i}
                x="35"
                y={45 + (i * 30)}
                textAnchor="end"
                fontSize="10"
                fill="var(--accent-strong)"
              >
                ${Math.round(value)}
              </text>
            );
          })}
        </svg>
        
        {/* X-axis labels */}
        <div className="chart-labels">
          {data.map((point, index) => (
            <span key={index} className="chart-label">
              {point.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Chart;
