import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import AppNavigator from './src/navigation/AppNavigator';

// TODO (Tai, after Anastasiia pushes FavoritesContext):
// import { FavoritesProvider } from './src/context/FavoritesContext';
// and wrap <NavigationContainer> in <FavoritesProvider>.

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <AppNavigator />
      </NavigationContainer>
      <StatusBar style="dark" />
    </SafeAreaProvider>
  );
}
