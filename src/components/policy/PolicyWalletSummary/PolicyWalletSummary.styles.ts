import { StyleSheet } from 'react-native';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../../../theme';

export const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: COLORS.navy900,
    borderRadius: RADII.xl,
    padding: SPACING.md + 2,
    marginBottom: SPACING.md,
    overflow: 'hidden',
    ...SHADOWS.elevated,
  },
  accentOrbTop: {
    position: 'absolute',
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(20, 184, 166, 0.14)',
    top: -48,
    right: -32,
  },
  accentOrbBottom: {
    position: 'absolute',
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    bottom: -36,
    left: -24,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  walletBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: 'rgba(20, 184, 166, 0.18)',
    paddingHorizontal: SPACING.xs + 2,
    paddingVertical: 4,
    borderRadius: RADII.pill,
  },
  walletBadgeText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.teal100,
    fontWeight: '700',
  },
  totalCountText: {
    ...TYPOGRAPHY.caption,
    color: '#94A3B8',
  },
  coverageLabel: {
    ...TYPOGRAPHY.caption,
    color: '#CBD5E1',
    marginBottom: 2,
  },
  coverageValue: {
    ...TYPOGRAPHY.display,
    color: COLORS.textInverse,
    marginBottom: SPACING.md,
  },
  metricsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: RADII.md,
    paddingVertical: SPACING.xs + 2,
    paddingHorizontal: SPACING.sm,
  },
  metricCell: {
    flex: 1,
    alignItems: 'center',
  },
  metricDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    marginVertical: 2,
  },
  metricNumber: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textInverse,
  },
  metricLabel: {
    ...TYPOGRAPHY.caption,
    fontSize: 11,
    color: '#CBD5E1',
    marginTop: 1,
  },
});
