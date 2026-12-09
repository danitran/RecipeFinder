// PLACEHOLDER by Tai so the Favorites tab works.
// Owner: Anastasiia – replace with the full Favorites screen (useFavorites + FlatList).
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import RecipeCard from '../components/RecipeCard';
import { useFavorites } from '../context/FavoritesContext';
import { colors, fontSize, spacing } from '../utils/theme';

export default function FavoritesScreen({ navigation }) {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <FlatList
      style={styles.screen}
      contentContainerStyle={styles.content}
      data={favorites}
      keyExtractor={(meal) => meal.idMeal}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <RecipeCard
            meal={item}
            onPress={() =>
              navigation.navigate('RecipeDetails', {
                id: item.idMeal,
                name: item.strMeal,
              })
            }
          />
          <Pressable
            style={styles.removeButton}
            accessibilityRole="button"
            accessibilityLabel={`Remove ${item.strMeal} from favorites`}
            onPress={() => removeFavorite(item.idMeal)}
          >
            <Ionicons name="close" size={24} color={colors.danger} />
          </Pressable>
        </View>
      )}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Ionicons name="heart-outline" size={48} color={colors.muted} />
          <Text style={styles.emptyText}>
            No favourites yet. Tap ♡ on a recipe to save it.
          </Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    padding: spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  removeButton: {
    padding: spacing.md,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    marginTop: spacing.md,
    fontSize: fontSize.md,
    color: colors.muted,
    textAlign: 'center',
  },
});
