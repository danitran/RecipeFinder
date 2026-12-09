import { StyleSheet, Text, View } from 'react-native';
import { colors, fontSize, spacing } from '../utils/theme';

export default function IngredientItem({ name, measure }) {
  return (
    <View style={styles.row}>
      <Text style={styles.name}>{name}</Text>
      <Text style={styles.measure}>{measure}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  name: {
    flex: 1,
    marginRight: spacing.md,
    fontSize: fontSize.md,
    color: colors.text,
  },
  measure: {
    fontSize: fontSize.md,
    color: colors.muted,
  },
});
 