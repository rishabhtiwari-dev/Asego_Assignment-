import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ClipboardList, Shield, User } from 'lucide-react-native';
import {
  ClaimsListScreen,
  PolicyListScreen,
  ProfileSettingsScreen,
} from '../screens';
import { COLORS } from '../theme';
import type { MainTabParamList } from '../types';
import { navigationStyles } from './navigation.styles';
import { useMainTabsNavigator } from './useMainTabsNavigator';

const Tab = createBottomTabNavigator<MainTabParamList>();

type TabIconProps = { color: string; size: number };

const renderPoliciesIcon = ({ color, size }: TabIconProps) => (
  <Shield size={size} color={color} />
);

const renderClaimsIcon = ({ color, size }: TabIconProps) => (
  <ClipboardList size={size} color={color} />
);

const renderProfileIcon = ({ color, size }: TabIconProps) => (
  <User size={size} color={color} />
);

export const MainTabsNavigator: React.FC = () => {
  const { tabBarStyle } = useMainTabsNavigator();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.teal600,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarStyle,
        tabBarLabelStyle: navigationStyles.tabBarLabel,
      }}
    >
      <Tab.Screen
        name="PoliciesTab"
        component={PolicyListScreen}
        options={{
          title: 'Policies',
          tabBarIcon: renderPoliciesIcon,
        }}
      />
      <Tab.Screen
        name="ClaimsTab"
        component={ClaimsListScreen}
        options={{
          title: 'Claims',
          tabBarIcon: renderClaimsIcon,
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileSettingsScreen}
        options={{
          title: 'Account',
          tabBarIcon: renderProfileIcon,
        }}
      />
    </Tab.Navigator>
  );
};
