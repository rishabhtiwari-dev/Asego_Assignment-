import { StyleSheet } from 'react-native';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../../../theme';

export const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: COLORS.overlay,
    justifyContent: 'center',
    padding: SPACING.lg,
  },
  sheet: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.xl,
    padding: SPACING.md,
    ...SHADOWS.floating,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  headerTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
  },
  closeButton: {
    padding: SPACING.xxs,
  },
  passCard: {
    backgroundColor: COLORS.navy900,
    borderRadius: RADII.lg,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    overflow: 'hidden',
  },
  passGlow: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: 'rgba(20, 184, 166, 0.16)',
    top: -30,
    right: -25,
  },
  passTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  brandText: {
    ...TYPOGRAPHY.overline,
    color: COLORS.teal100,
  },
  planTitle: {
    ...TYPOGRAPHY.h2,
    color: COLORS.textInverse,
    marginBottom: 4,
  },
  policyNumber: {
    ...TYPOGRAPHY.mono,
    color: COLORS.teal500,
    marginBottom: SPACING.md,
  },
  gridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
    gap: SPACING.sm,
  },
  gridCell: {
    flex: 1,
  },
  cellLabel: {
    ...TYPOGRAPHY.caption,
    fontSize: 11,
    color: '#94A3B8',
    marginBottom: 2,
  },
  cellValue: {
    ...TYPOGRAPHY.bodySmall,
    fontWeight: '600',
    color: COLORS.textInverse,
  },
  barcodeStrip: {
    marginTop: SPACING.xs,
    paddingTop: SPACING.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.14)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  helplineText: {
    ...TYPOGRAPHY.caption,
    color: '#CBD5E1',
  },
});
