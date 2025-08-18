import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getMenuCategories } from '../../stores/menuStore';
import { CategoryCard } from '../CategoryCard/CategoryCard';
import { getMenuItems } from '../../stores/menuStore';
import { LoadingScreen } from '../LoadingScreen/LoadingScreen';
import { ErrorHandler } from '../ErrorHandler/ErrorHandler';
import './CategorySelectionStep.css';

export const CategorySelectionStep = () => {
  const dispatch = useDispatch();
  const { token } = useSelector(state => state.auth);
  const { menuCategories, menuItems, isLoading, error } = useSelector(state => state.menu);
  const [currentCategory, setCurrentCategory] = useState('');

  // Get's the categories
  useEffect(() => {
    dispatch(getMenuCategories({ token }));
  }, [dispatch, token]);

  // Set the first category as active
  useEffect(() => {
    if (menuCategories.length > 0) {
      setCurrentCategory(menuCategories[0]);
    }
  }, [token, menuCategories, dispatch])

  // Get's the menuItems in base of the currentCategory
  useEffect(() => {
    if (currentCategory) {
      dispatch(getMenuItems({ token, filters: { category: currentCategory } }))
    }
  }, [token, dispatch, currentCategory])

  if (isLoading) {
    return (
      <LoadingScreen />
    )
  }

  if (error) {
    return (
      <ErrorHandler errorMessage={error} />
    )
  }

  return (
    <div className='category-selection'>
      <div className='category-selection__btns-container'>
        {menuCategories.map((category, index) => (
          <button
            className={`category-selection__button active-${category === currentCategory}`}
            key={'category-' + index}
            value={category}
            onClick={() => setCurrentCategory(category)}>{category}</button>
        ))}
      </div>
      <div className='category-selection__grid'>
        {menuItems.map((item) => (
          <CategoryCard categoryTitle={item.name} />
        ))}
      </div>
    </div>
  )

}
