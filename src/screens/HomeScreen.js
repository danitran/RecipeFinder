import { useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import SearchBar from '../components/SearchBar';
import CategoryChip from '../components/CategoryChip';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import useApiData from '../hooks/useApiData';
import { getCategories, getRandomMeal } from '../utils/api';
import { colors, fontSize, radius, spacing } from '../utils/theme';

const POPULAR_COUNT = 6;

export default function HomeScreen({ navigation }) {
  const [query, setQuery] = useState('');
  const [randomLoading, setRandomLoading] = useState(false);
  const [randomError, setRandomError] = useState(null);
  const { data: categories, loading, error, refetch } = useApiData(getCategories, []);

  // 2 columns on phones, 3 on wider screens (tablets / landscape)
  const { width } = useWindowDimensions();
  const columns = width >= 600 ? 3 : 2;
  const tileWidth = (width - spacing.lg * 2 - spacing.md * (columns - 1)) / columns;

  const handleSearch = () => {
    const text = query.trim();
    if (!text) return;
    navigation.navigate('RecipeList', { query: text });
  };

  const openCategory = (category) => {
    navigation.navigate('RecipeList', { category: category.strCategory });
  };

  const handleSurprise = async () => {
    setRandomLoading(true);
    setRandomError(null);
    try {
      const meal = await getRandomMeal();
      if (meal) {
        navigation.navigate('RecipeDetails', { id: meal.idMeal, name: meal.strMeal });
      }
    } catch (err) {
      setRandomError(err.message);
    } finally {
      setRandomLoading(false);
    }
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>What would you like to cook today?</Text>

      <SearchBar
        value={query}
        onChangeText={setQuery}
        onSubmit={handleSearch}
        placeholder="Search recipes (e.g. chicken)"
      />

      <Pressable
        onPress={handleSurprise}
        disabled={randomLoading}
        style={({ pressed }) => [styles.surpriseButton, pressed && styles.pressed]}
        accessibilityRole="button"
      >
        {randomLoading ? (
          <ActivityIndicator color={colors.primary} />
        ) : (
          <>
            <Ionicons name="shuffle" size={20} color={colors.primary} />
            <Text style={styles.surpriseText}>Surprise me</Text>
          </>
        )}
      </Pressable>
      {randomError && <Text style={styles.inlineError}>{randomError}</Text>}

      {loading && !categories ? (
        <View style={styles.stateBox}>
          <LoadingSpinner message="Loading categories..." />
        </View>
      ) : error && !categories ? (
        <View style={styles.stateBox}>
          <ErrorMessage message={error} onRetry={refetch} />
        </View>
      ) : (
        <>
          <Text style={styles.sectionTitle}>Categories</Text>
          <FlatList
            data={categories}
            horizontal
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => item.idCategory}
            renderItem={({ item }) => (
              <CategoryChip category={item} onPress={() => openCategory(item)} />
            )}
            contentContainerStyle={styles.chipRow}
          />

          <Text style={styles.sectionTitle}>Popular categories</Text>
          <View style={styles.grid}>
            {categories?.slice(0, POPULAR_COUNT).map((item) => (
              <CategoryChip
                key={item.idCategory}
                category={item}
                size="large"
                width={tileWidth}
                onPress={() => openCategory(item)}
              />
            ))}
          </View>
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
  },
  title: {
    fontSize: fontSize.xxl,
    fontWeight: '700',
    color: colors.text,
    marginBottom: spacing.lg,
  },
  surpriseButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    height: 44,
    marginTop: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1.5,
    borderColor: colors.primary,
    backgroundColor: colors.primaryLight,
  },
  surpriseText: {
    marginLeft: spacing.sm,
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.primary,
  },
  inlineError: {
    marginTop: spacing.sm,
    color: colors.danger,
    fontSize: fontSize.sm,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.text,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  chipRow: {
    paddingRight: spacing.lg,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  stateBox: {
    height: 240,
  },
  pressed: {
    opacity: 0.7,
  },
});
