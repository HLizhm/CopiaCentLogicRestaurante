import { FoodCard } from '../FoodCard/FoodCard'
import './MenuBlock.css'

export const MenuBlock = (category) => {
    return (
        <div className="menu-block">
            <h3 className="menu-block-title">{category.category}</h3>
            <div className="menu-block-grid">
                <FoodCard key='1' />
                <FoodCard key='2' />
                <FoodCard key='3' />
                <FoodCard key='4' />
                <FoodCard key='5' />
                <FoodCard key='6' />
                <FoodCard key='7' />
                <FoodCard key='8' />
            </div>
        </div>
    )
}