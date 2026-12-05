import { Image, Pressable, StyleSheet, Text } from 'react-native';
import { colors, fontSize, radius, spacing } from '../utils/theme';

/**
 * A category with its image and name.
 * Props:
 *  - category: { strCategory, strCategoryThumb }
 *  - onPress
 *  - size: 'small' (horizontal chip row) or 'large' (grid tile)
 *  - width: tile width for the 'large' size
 */
export default function CategoryChip({ category, onPress, size = 'small', width }) {
  const isLarge = size === 'large';

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        isLarge ? [styles.tile, { width }] : styles.chip,
        pressed && styles.pressed,
      ]}
      accessibilityRole="button"
      accessibilityLabel={`${category.strCategory} recipes`}
    >
      <Image
        source={{ uri: category.strCategoryThumb }}
        style={isLarge ? styles.tileImage : styles.chipImage}
        resizeMode="contain"
      />
      <Text style={isLarge ? styles.tileText : styles.chipText} numberOfLines={1}>
        {category.strCategory}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    width: 80,
    alignItems: 'center',
    marginRight: spacing.md,
  },
  chipImage: {
    width: 72,
    height: 60,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    marginBottom: spacing.xs,
  },
  chipText: {
    fontSize: fontSize.sm,
    color: colors.text,
  },
  tile: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing.md,
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  tileImage: {
    width: '100%',
    height: 80,
    marginBottom: spacing.sm,
  },
  tileText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text,
  },
  pressed: {
    opacity: 0.6,
  },
});
