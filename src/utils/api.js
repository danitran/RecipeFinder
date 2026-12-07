import axios from 'axios';

// TheMealDB – free public recipe API (test key "1" is allowed for educational use)
const api = axios.create({
  baseURL: 'https://www.themealdb.com/api/json/v1/1/',
  timeout: 10000,
});

// Turns any Axios error into one short, user-friendly message
const toError = (error) => {
  if (error.code === 'ECONNABORTED') {
    return new Error('The server took too long to respond. Please try again.');
  }
  if (!error.response) {
    return new Error('No internet connection. Please check your network.');
  }
  return new Error(`Something went wrong (error ${error.response.status}).`);
};

/** Search meals by keyword. Returns an array (empty when nothing matches). */
export const searchMeals = async (query) => {
  try {
    const response = await api.get('search.php', { params: { s: query } });
    return response.data.meals ?? [];
  } catch (error) {
    throw toError(error);
  }
};

/** List all meal categories: { idCategory, strCategory, strCategoryThumb, ... } */
export const getCategories = async () => {
  try {
    const response = await api.get('categories.php');
    return response.data.categories ?? [];
  } catch (error) {
    throw toError(error);
  }
};

/** Meals in one category: { idMeal, strMeal, strMealThumb } */
export const getMealsByCategory = async (category) => {
  try {
    const response = await api.get('filter.php', { params: { c: category } });
    return response.data.meals ?? [];
  } catch (error) {
    throw toError(error);
  }
};

/** Full recipe by ID, or null if it does not exist. */
export const getMealById = async (id) => {
  try {
    const response = await api.get('lookup.php', { params: { i: id } });
    return response.data.meals?.[0] ?? null;
  } catch (error) {
    throw toError(error);
  }
};

/** One random full recipe. */
export const getRandomMeal = async () => {
  try {
    const response = await api.get('random.php');
    return response.data.meals?.[0] ?? null;
  } catch (error) {
    throw toError(error);
  }
};
