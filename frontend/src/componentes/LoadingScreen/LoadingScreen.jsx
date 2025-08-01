import './LoadingScreen.css'
import { LoadingSpinner } from '../LoadingSpinner/LoadingSpinner.jsx';

export const LoadingScreen = () => {
    return (
        <div className="loading-page">
            <div className="loading-page-container">
                <LoadingSpinner size='big'/>
            </div>
        </div>
    )
}