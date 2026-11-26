import { StyleSheet } from 'react-native';
import { RADII, SPACING, TYPOGRAPHY } from '../../../theme';

export const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.xs + 2,
    paddingVertical: SPACING.xxs,
    gap: 5,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  label: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
  },
});
