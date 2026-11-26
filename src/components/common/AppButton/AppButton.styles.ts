import { StyleSheet } from 'react-native';
import { RADII, SPACING, TYPOGRAPHY } from '../../../theme';

export const styles = StyleSheet.create({
  base: {
    minHeight: 48,
    borderRadius: RADII.md,
    borderWidth: 1,
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
  },
  compact: {
    minHeight: 38,
    paddingVertical: SPACING.xs,
    paddingHorizontal: SPACING.sm,
  },
  disabled: {
    opacity: 0.55,
  },
  pressed: {
    opacity: 0.85,
  },
  label: {
    ...TYPOGRAPHY.h3,
    fontSize: 15,
  },
  compactLabel: {
    ...TYPOGRAPHY.bodySmall,
    fontWeight: '600',
  },
});
