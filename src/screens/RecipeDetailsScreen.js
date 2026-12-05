// PLACEHOLDER by Tai so navigation works end to end.
// Owner: Anastasiia – replace with the full Recipe Details screen.
import { StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, spacing } from '../utils/theme';

export default function RecipeDetailsScreen({ route }) {
  const { id, name } = route.params ?? {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.text}>Recipe ID: {id}</Text>
      <Text style={styles.text}>Full details coming soon.</Text>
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
  title: {
    fontSize: fontSize.xl,
    fontWeight: '700',
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  text: {
    fontSize: fontSize.md,
    color: colors.muted,
  },
});
