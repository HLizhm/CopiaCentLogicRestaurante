import './LoadingSpinner.css';

export const LoadingSpinner = ({ size = 'medium' }) => {
  return <span className={`spinner ${size}`}></span>;
};