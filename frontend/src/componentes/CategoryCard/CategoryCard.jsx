import './CategoryCard.css'

export const CategoryCard = ({categoryTitle}) => {
    return (
        <div className="category-card">
            <img className='category-card__img' />
            <span className='category-card__span'>{categoryTitle}</span>
        </div>
    )
}