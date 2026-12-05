// Temporary screen – replaced in feature/search
import { StyleSheet, Text, View } from 'react-native';

export default function RecipeListScreen() {
  return (
    <View style={styles.container}>
      <Text>Recipe List</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
