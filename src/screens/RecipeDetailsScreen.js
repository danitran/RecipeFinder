// PLACEHOLDER by Tai so navigation works end to end.
// Owner: Anastasiia – replace with the full Recipe Details screen.
import { useRef } from 'react';
import {
 Animated,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import useApiData from '../hooks/useApiData';
import { getMealById } from '../utils/api';
import { colors, fontSize, spacing } from '../utils/theme';
import IngredientItem from '../components/IngredientItem';
import { Ionicons } from '@expo/vector-icons';
import { useFavorites } from '../context/FavoritesContext';


export default function RecipeDetailsScreen({ route, navigation }) {
  const { id } = route.params ?? {};
  const photoOpacity = useRef(new Animated.Value(0)).current;
  const { data: meal, loading, error, refetch } = useApiData(
    () => (id ? getMealById(id) : Promise.resolve(null)),
    [id]
  );
const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  if (loading) {
    return <LoadingSpinner message="Loading recipe..." />;
  }

  if (error || !meal) {
    return (
      <ErrorMessage
        message={error || 'Recipe not found.'}
        onRetry={refetch}
      />
    );
  }
const saved = isFavorite(meal.idMeal);

function toggleFavorite() {
  if (saved) {
    removeFavorite(meal.idMeal);
  } else {
    addFavorite(meal);
  }
}
  const ingredients = [];

  for (let index = 1; index <= 20; index++) {
    const name = meal[`strIngredient${index}`]?.trim();
    const measure = meal[`strMeasure${index}`]?.trim();

    if (name) {
      ingredients.push({ index, name, measure });
    }
  }

  const categoryAndCuisine = [meal.strCategory, meal.strArea]
    .filter(Boolean)
    .join(' · ');
  const youtubeUrl = meal.strYoutube?.trim();

  return (
    <ScrollView style={styles.screen}>
     <View><Pressable
  accessibilityRole="button"
  accessibilityLabel="Go back"
  onPress={() => navigation.goBack()}
  style={styles.photoBackButton}
>
  <Ionicons name="arrow-back" size={24} color={colors.text} />
</Pressable>
<Pressable
  accessibilityRole="button"
  accessibilityLabel={saved ? 'Remove from favorites' : 'Add to favorites'}
  onPress={toggleFavorite}
  style={[styles.photoBackButton, { left: undefined, right: spacing.md }]}
>
  <Ionicons
    name={saved ? 'heart' : 'heart-outline'}
    size={24}
    color={colors.primary}
  />
</Pressable>
      <Animated.Image
  source={{ uri: meal.strMealThumb }}
  style={[styles.photo, { opacity: photoOpacity }]}
  onLoad={() => {
    photoOpacity.setValue(0);
    Animated.timing(photoOpacity, {
      toValue: 1,
      duration: 350,
      useNativeDriver: true,
    }).start();
  }}
/></View> 

      <View style={styles.content}>
        <Text style={styles.title}>{meal.strMeal}</Text>
        {categoryAndCuisine ? (
          <Text style={styles.muted}>{categoryAndCuisine}</Text>
        ) : null}

        <Text style={styles.heading}>Ingredients</Text>
        {ingredients.map(({ index, name, measure }) => (
  <IngredientItem key={index} name={name} measure={measure} />
))}

        <Text style={styles.heading}>Instructions</Text>
        <Text style={styles.body}>{meal.strInstructions?.trim()}</Text>

        {youtubeUrl ? (
          <Pressable
            accessibilityRole="link"
            onPress={() => Linking.openURL(youtubeUrl)}
            style={styles.videoButton}
          >
            <Text style={styles.body}>Watch on YouTube</Text>
          </Pressable>
        ) : null}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  photo: {
    width: '100%',
    height: 280,
    backgroundColor: colors.surface,
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: '700',
    color: colors.text,
  },
  heading: {
    marginTop: spacing.xl,
    marginBottom: spacing.sm,
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.text,
  },
  body: {
    fontSize: fontSize.md,
    lineHeight: 22,
    color: colors.text,
  },
  muted: {
    fontSize: fontSize.md,
    color: colors.muted,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  ingredientName: {
    flex: 1,
    marginRight: spacing.md,
  },
  videoButton: {
    alignSelf: 'flex-start',
    marginTop: spacing.lg,
    padding: spacing.md,
    backgroundColor: colors.primaryLight,
  },
  photoBackButton: {
    position: 'absolute',
    top: spacing.lg,
    left: spacing.md,
    zIndex: 1,
  },
});