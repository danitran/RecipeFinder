// PLACEHOLDER by Tai so the Recipe List screen can run.
// Owner: Anastasiia – replace with the final design (keep the same props).
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, radius, spacing } from '../utils/theme';

/**
 * Props: meal, onPress, onToggleFavorite, isFavorite
 * The heart only shows when onToggleFavorite is passed.
 */
export default function RecipeCard({ meal, onPress, onToggleFavorite, isFavorite = false }) {
  const details = [meal.strCategory, meal.strArea].filter(Boolean).join(' · ');

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
      accessibilityRole="button"
      accessibilityLabel={meal.strMeal}
    >
      <Image source={{ uri: meal.strMealThumb }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {meal.strMeal}
        </Text>
        {details ? <Text style={styles.details}>{details}</Text> : null}
      </View>
      {onToggleFavorite && (
        <Pressable onPress={onToggleFavorite} hitSlop={10} accessibilityLabel="Toggle favourite">
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={24}
            color={colors.primary}
          />
        </Pressable>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.sm,
    marginBottom: spacing.md,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  info: {
    flex: 1,
    marginHorizontal: spacing.md,
  },
  name: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.text,
  },
  details: {
    marginTop: spacing.xs,
    fontSize: fontSize.sm,
    color: colors.muted,
  },
  pressed: {
    opacity: 0.7,
  },
});
