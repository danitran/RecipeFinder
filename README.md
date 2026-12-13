# Recipe Finder 🍳

**SODV2205 – React Native App Development · Final Term Project**
**Team Spice Coders:** Tai Tran (Lead) · Anastasiia

Recipe Finder is a React Native (Expo) mobile app for searching, browsing and saving recipes. All data comes live from [TheMealDB API](https://www.themealdb.com/api.php) using Axios and `async/await` — no local data or database.

> **Status:** In development. Core, navigation and the search flow (Home/Search, Recipe List) are done; Recipe Details and Favorites are in progress.

---

## Project Overview

- Search recipes by keyword (e.g. "chicken", "pasta")
- Browse recipes by category (Beef, Seafood, Vegetarian, Dessert, …)
- View a recipe's photo, ingredients, instructions and YouTube video
- Save favourite recipes in a Favorites tab
- Loading spinner, error message with retry, and empty states

**Screens:** Home/Search → Recipe List → Recipe Details (Stack), plus Favorites (Bottom Tab).

## API Used

**TheMealDB** – free public recipe API (test key `1`, for development and educational use).
Base URL: `https://www.themealdb.com/api/json/v1/1/`

| Endpoint | Purpose |
| --- | --- |
| `search.php?s={name}` | Search meals by keyword |
| `categories.php` | List all categories |
| `filter.php?c={category}` | Meals in a category |
| `lookup.php?i={id}` | Full recipe details |
| `random.php` | Random recipe |

## Tech Stack

| Requirement | Implementation |
| --- | --- |
| Framework | React Native with Expo |
| API calls | Axios + `async/await` (`src/utils/api.js`) |
| Hooks | `useState`, `useEffect`, `useReducer` (favourites), custom hook `useApiData()` |
| Navigation | `@react-navigation/native` – Bottom Tabs + Native Stack |
| Lists | `FlatList` (recipe list, favourites, horizontal categories) |
| Components | `Header`, `SearchBar`, `RecipeCard`, `CategoryChip`, `IngredientItem`, `LoadingSpinner`, `ErrorMessage` |
| Layout | `StyleSheet`, Flexbox, padding/margin, `position: 'absolute'` |
| Icons | `Ionicons` from `@expo/vector-icons` |

## Setup Steps

> Requires [Node.js](https://nodejs.org/) (LTS) and the **Expo Go** app on your phone (or an Android/iOS emulator).

```bash
# 1. Clone the repository
git clone https://github.com/danitran/RecipeFinder.git
cd RecipeFinder

# 2. Install dependencies
npm install

# 3. Start the app
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS). No API key is needed.

## Project Structure

```
RecipeFinder/
├── App.js
├── RecipeFinder-Phase1/RecipeFinder/docs/   # proposal + wireframes (Phase 1)
└── src/
    ├── components/    # Header, SearchBar, RecipeCard, CategoryChip, IngredientItem, LoadingSpinner, ErrorMessage
    ├── screens/       # HomeScreen, RecipeListScreen, RecipeDetailsScreen, FavoritesScreen
    ├── navigation/    # AppNavigator (Tabs + Stack)
    ├── hooks/         # useApiData.js
    ├── context/       # FavoritesContext (useReducer)
    └── utils/         # api.js (Axios), theme.js
```

## Team Contributions

| Member | Responsibilities |
| --- | --- |
| **Tai Tran** (Lead) | Repo & Expo setup, Axios API service, `useApiData` custom hook, React Navigation, Home/Search & Recipe List screens, `SearchBar`, `CategoryChip`, `LoadingSpinner`, `ErrorMessage`, README, code review & merging |
| **Anastasiia** | Recipe Details & Favorites screens, `useReducer` favourites, `RecipeCard`, `Header`, `IngredientItem`, icons & theme, screenshots |

**Workflow:** each member works on a `feature/<name>` branch and merges through a pull request.

## Development Timeline

| Week | Milestone |
| --- | --- |
| Week 1 | Proposal, wireframes and repository submitted (Phase 1) |
| Week 2 | API service, custom hook and navigation; screens built with sample data |
| Week 3 | Live API connected to all screens; favourites, loading and error states |
| Week 4 | Testing on different screen sizes, bug fixes, final README and screenshots |

## Wireframes

| Home / Search | Recipe List | Recipe Details | Favorites |
| --- | --- | --- | --- |
| ![Home](RecipeFinder-Phase1/RecipeFinder/docs/wireframes/01-home-search.png) | ![List](RecipeFinder-Phase1/RecipeFinder/docs/wireframes/02-recipe-list.png) | ![Details](RecipeFinder-Phase1/RecipeFinder/docs/wireframes/03-recipe-details.png) | ![Favorites](RecipeFinder-Phase1/RecipeFinder/docs/wireframes/04-favorites.png) |

Full proposal: [Proposal_RecipeFinder.pdf](RecipeFinder-Phase1/RecipeFinder/docs/Proposal_RecipeFinder.pdf)

## Screenshots

| Home / Search | Recipe List | Recipe Details | Favorites |
| --- | --- | --- | --- |
| ![Home](screenshots/01-home.png) | ![Recipe List](screenshots/02-recipe-list.png) | ![Recipe Details](screenshots/03-recipe-details.png) | ![Favorites](screenshots/04-favorites.png) |
