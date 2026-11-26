import type { NavigatorScreenParams } from '@react-navigation/native';

export type MainTabParamList = {
  PoliciesTab: undefined;
  ClaimsTab: undefined;
  ProfileTab: undefined;
};

export type RootStackParamList = {
  Login: undefined;
  MainTabs: NavigatorScreenParams<MainTabParamList> | undefined;
  PolicyDetail: { policyId: string };
  RaiseClaim: { policyId?: string };
};
