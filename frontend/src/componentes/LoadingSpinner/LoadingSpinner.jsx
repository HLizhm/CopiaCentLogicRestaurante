import './LoadingSpinner.css';

export const LoadingSpinner = ({size}) => {
    return (
        <span className={`spinner ${size}`}></span>
    )
}