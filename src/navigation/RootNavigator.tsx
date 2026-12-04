
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { useAppSelector } from '../store/hooks';
import { COLORS } from '../constants/theme';
import AppNavigator from './AppNavigator';
import AuthStack from './AuthStack';      

export default function RootNavigator() {
  const { user, initializing } = useAppSelector((s) => s.auth);


  if (initializing) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      {/*  Renderizado condicional: si no hay user, el árbol de tabs
          directamente NO EXISTE. Es imposible navegar a Home sin loguearse. */}
      {user ? <AppNavigator /> : <AuthStack />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
});