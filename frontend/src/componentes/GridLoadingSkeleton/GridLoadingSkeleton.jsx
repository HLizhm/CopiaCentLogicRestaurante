import './GridLoadingSkeleton.css';

export const GridLoadingSkeleton = () => {
  return (
    <div className='grid-loading-skeleton'>
        <div className="grid-loading-skeleton__item"></div>
        <div className="grid-loading-skeleton__item"></div>
        <div className="grid-loading-skeleton__item"></div>
        <div className="grid-loading-skeleton__item"></div>
        <div className="grid-loading-skeleton__item"></div>
        <div className="grid-loading-skeleton__item"></div>
    </div>
  )
}