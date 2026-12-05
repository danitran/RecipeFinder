// PLACEHOLDER by Tai so the Favorites tab works.
// Owner: Anastasiia – replace with the full Favorites screen (useFavorites + FlatList).
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, fontSize, spacing } from '../utils/theme';

export default function FavoritesScreen() {
  return (
    <View style={styles.container}>
      <Ionicons name="heart-outline" size={48} color={colors.muted} />
      <Text style={styles.text}>No favourites yet.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    backgroundColor: colors.background,
  },
  text: {
    marginTop: spacing.md,
    fontSize: fontSize.lg,
    color: colors.muted,
  },
});
