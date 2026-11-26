import { StyleSheet } from 'react-native';
import { COLORS, TYPOGRAPHY } from '../theme';

export const navigationStyles = StyleSheet.create({
  splashContainer: {
    flex: 1,
    backgroundColor: COLORS.navy900,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  splashTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textInverse,
  },
  tabBar: {
    backgroundColor: COLORS.surface,
    borderTopColor: COLORS.border,
    borderTopWidth: 1,
    paddingTop: 6,
  },
  tabBarLabel: {
    ...TYPOGRAPHY.caption,
    fontSize: 11,
    fontWeight: '600',
  },
  headerStyle: {
    backgroundColor: COLORS.surface,
  },
  headerTitleStyle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
  },
});
