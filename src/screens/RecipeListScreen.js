import { useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import RecipeCard from "../components/RecipeCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";
import useApiData from "../hooks/useApiData";
import { getMealsByCategory, searchMeals } from "../utils/api";
import { colors, fontSize, spacing } from "../utils/theme";
import { useFavorites } from "../context/FavoritesContext";

/**
 * Shows recipes for a search word or a category.
 * Route params: { query } or { category }
 */
export default function RecipeListScreen({ route, navigation }) {
  const { query, category } = route.params ?? {};
  const [refreshing, setRefreshing] = useState(false);

  const {
    data: meals,
    loading,
    error,
    refetch,
  } = useApiData(
    () => (query ? searchMeals(query) : getMealsByCategory(category)),
    [query, category],
  );

  // One column on phones, two on wide screens
  const { width } = useWindowDimensions();
  const numColumns = width >= 700 ? 2 : 1;

  const handleRefresh = async () => {
    setRefreshing(true);
    await refetch();
    setRefreshing(false);
  };

  const openRecipe = (meal) => {
    navigation.navigate("RecipeDetails", {
      id: meal.idMeal,
      name: meal.strMeal,
    });
  };
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  function toggleFavorite(meal) {
    if (isFavorite(meal.idMeal)) {
      removeFavorite(meal.idMeal);
    } else {
      addFavorite(meal);
    }
  }
  if (loading && !meals && !refreshing) {
    return <LoadingSpinner message="Finding recipes..." />;
  }

  if (error && !meals) {
    return <ErrorMessage message={error} onRetry={refetch} />;
  }

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      data={meals}
      key={numColumns} // FlatList must re-mount when the column count changes
      numColumns={numColumns}
      columnWrapperStyle={numColumns > 1 ? styles.row : undefined}
      keyExtractor={(item) => item.idMeal}
      renderItem={({ item }) => (
        <View style={numColumns > 1 ? styles.half : styles.full}>
          <RecipeCard
            // filter.php does not return the category, so add it from the route
            meal={{ ...item, strCategory: item.strCategory ?? category }}
            onPress={() => openRecipe(item)}
            isFavorite={isFavorite(item.idMeal)}
            onToggleFavorite={() =>
              toggleFavorite({
                ...item,
                strCategory: item.strCategory ?? category,
              })
            }
          />
        </View>
      )}
      ListHeaderComponent={
        meals?.length ? (
          <Text style={styles.count}>
            {meals.length} {meals.length === 1 ? "recipe" : "recipes"} found
          </Text>
        ) : null
      }
      ListEmptyComponent={
        <View style={styles.empty}>
          <Ionicons name="search-outline" size={48} color={colors.muted} />
          <Text style={styles.emptyTitle}>No recipes found</Text>
          <Text style={styles.emptyText}>
            Try another word, like "pasta" or "beef".
          </Text>
        </View>
      }
      refreshing={refreshing}
      onRefresh={handleRefresh}
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    flexGrow: 1,
  },
  row: {
    justifyContent: "space-between",
  },
  full: {
    flex: 1,
  },
  half: {
    width: "48.5%",
  },
  count: {
    fontSize: fontSize.sm,
    color: colors.muted,
    marginBottom: spacing.md,
  },
  empty: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: spacing.xl * 2,
  },
  emptyTitle: {
    marginTop: spacing.md,
    fontSize: fontSize.lg,
    fontWeight: "600",
    color: colors.text,
  },
  emptyText: {
    marginTop: spacing.xs,
    fontSize: fontSize.md,
    color: colors.muted,
    textAlign: "center",
  },
});
