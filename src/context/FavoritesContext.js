import { createContext, useContext, useReducer } from 'react';

const FavoritesContext = createContext(null);

function favoritesReducer(favorites, action) {
  switch (action.type) {
    case 'ADD_FAVORITE':
      if (favorites.some((meal) => meal.idMeal === action.meal.idMeal)) {
        return favorites;
      }
      return [...favorites, action.meal];

    case 'REMOVE_FAVORITE':
      return favorites.filter((meal) => meal.idMeal !== action.id);

    default:
      return favorites;
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, dispatch] = useReducer(favoritesReducer, []);

  function addFavorite({ idMeal, strMeal, strMealThumb, strCategory }) {
    dispatch({
      type: 'ADD_FAVORITE',
      meal: { idMeal, strMeal, strMealThumb, strCategory },
    });
  }

  function removeFavorite(id) {
    dispatch({ type: 'REMOVE_FAVORITE', id });
  }

  function isFavorite(id) {
    return favorites.some((meal) => meal.idMeal === id);
  }

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }

  return context;
}