import { StyleSheet } from 'react-native';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../../../theme';

export const styles = StyleSheet.create({
  skeletonList: {
    gap: SPACING.sm,
    paddingTop: SPACING.xs,
  },
  skeletonCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    gap: SPACING.sm,
  },
  skeletonTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skeletonLineShort: {
    height: 12,
    width: '38%',
    borderRadius: RADII.sm,
    backgroundColor: COLORS.border,
  },
  skeletonPill: {
    height: 22,
    width: 72,
    borderRadius: RADII.pill,
    backgroundColor: COLORS.neutralBg,
  },
  skeletonTitle: {
    height: 18,
    width: '72%',
    borderRadius: RADII.sm,
    backgroundColor: COLORS.neutralBg,
  },
  skeletonBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: SPACING.xxs,
  },
  skeletonStat: {
    height: 14,
    width: '28%',
    borderRadius: RADII.sm,
    backgroundColor: COLORS.border,
  },
  loadingBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.xs,
    paddingVertical: SPACING.xs,
  },
  loadingBannerText: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
    fontWeight: '500',
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.xl,
    alignItems: 'center',
    marginTop: SPACING.sm,
    ...SHADOWS.card,
  },
  iconCircleError: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.dangerBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  iconCircleEmpty: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.teal50,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: SPACING.md,
  },
  title: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  message: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: SPACING.lg,
  },
  actionButton: {
    minWidth: 160,
  },
});
