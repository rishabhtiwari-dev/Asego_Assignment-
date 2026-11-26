import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LoginScreen, PolicyDetailScreen, RaiseClaimScreen } from '../screens';
import { COLORS } from '../theme';
import type { RootStackParamList } from '../types';
import { MainTabsNavigator } from './MainTabsNavigator';
import { navigationStyles } from './navigation.styles';
import { useAppNavigator } from './useAppNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

export const AppNavigator: React.FC = () => {
  const { isHydrating, isAuthenticated } = useAppNavigator();

  if (isHydrating) {
    return (
      <View style={navigationStyles.splashContainer}>
        <ActivityIndicator size="large" color={COLORS.teal500} />
        <Text style={navigationStyles.splashTitle}>PolicyPocket</Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: navigationStyles.headerStyle,
          headerTitleStyle: navigationStyles.headerTitleStyle,
          headerTintColor: COLORS.navy900,
          headerShadowVisible: false,
        }}
      >
        {!isAuthenticated ? (
          <Stack.Screen
            name="Login"
            component={LoginScreen}
            options={{ headerShown: false }}
          />
        ) : (
          <>
            <Stack.Screen
              name="MainTabs"
              component={MainTabsNavigator}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="PolicyDetail"
              component={PolicyDetailScreen}
              options={{ title: 'Policy Details' }}
            />
            <Stack.Screen
              name="RaiseClaim"
              component={RaiseClaimScreen}
              options={{ title: 'Raise a Claim' }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
