import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import RecipeListScreen from '../screens/RecipeListScreen';
import RecipeDetailsScreen from '../screens/RecipeDetailsScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import { colors } from '../utils/theme';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';

const Tab = createBottomTabNavigator();
const HomeStack = createNativeStackNavigator();
const FavoritesStack = createNativeStackNavigator();

const stackOptions = {
  headerTintColor: colors.primary,
  headerTitleStyle: { color: colors.text },
  headerBackButtonDisplayMode: 'minimal',
};

// Home tab: Home/Search -> Recipe List -> Recipe Details
function HomeStackScreen() {
  return (
    <HomeStack.Navigator screenOptions={stackOptions}>
      <HomeStack.Screen name="Home" component={HomeScreen} options={{ title: 'Recipe Finder' }} />
      <HomeStack.Screen
        name="RecipeList"
        component={RecipeListScreen}
        options={({ route }) => ({
          title: route.params?.query ? `Results: "${route.params.query}"` : route.params?.category,
        })}
      />
      <HomeStack.Screen
        name="RecipeDetails"
        component={RecipeDetailsScreen}
        options={({ route }) => ({ title: route.params?.name ?? 'Recipe' })}
      />
    </HomeStack.Navigator>
  );
}

// Favorites tab: Favorites -> Recipe Details
function FavoritesStackScreen() {
  return (
    <FavoritesStack.Navigator screenOptions={stackOptions}>
      <FavoritesStack.Screen
        name="Favorites"
        component={FavoritesScreen}
       options={{
  title: 'My Favorites',
  header: () => (
    <SafeAreaView
      edges={['top']}
      style={{ backgroundColor: colors.background }}
    >
      <Header title="My Favorites" />
    </SafeAreaView>
  ),
}}
      />
      <FavoritesStack.Screen
        name="RecipeDetails"
        component={RecipeDetailsScreen}
        options={({ route }) => ({ title: route.params?.name ?? 'Recipe' })}
      />
    </FavoritesStack.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarIcon: ({ focused, color, size }) => {
          const icons = {
            HomeTab: focused ? 'home' : 'home-outline',
            FavoritesTab: focused ? 'heart' : 'heart-outline',
          };
          return <Ionicons name={icons[route.name]} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeStackScreen} options={{ title: 'Home' }} />
      <Tab.Screen
        name="FavoritesTab"
        component={FavoritesStackScreen}
        options={{ title: 'Favorites' }}
      />
    </Tab.Navigator>
  );
}
