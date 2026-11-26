import { StyleSheet } from 'react-native';
import { COLORS, RADII, SHADOWS, SPACING, TYPOGRAPHY } from '../../theme';

export const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    padding: SPACING.md,
    paddingBottom: SPACING.xxl,
  },
  heroCard: {
    backgroundColor: COLORS.navy900,
    borderRadius: RADII.xl,
    padding: SPACING.md + 2,
    marginBottom: SPACING.md,
    ...SHADOWS.elevated,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.sm,
  },
  categoryTag: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.sm,
    paddingVertical: 4,
  },
  categoryTagText: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.teal100,
  },
  planName: {
    ...TYPOGRAPHY.h1,
    color: COLORS.textInverse,
    marginBottom: 4,
  },
  policyNumber: {
    ...TYPOGRAPHY.mono,
    color: COLORS.teal500,
    marginBottom: SPACING.md,
  },
  heroStatsRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: RADII.md,
    padding: SPACING.sm,
    marginBottom: SPACING.sm,
  },
  heroStatCol: {
    flex: 1,
  },
  heroStatLabel: {
    ...TYPOGRAPHY.caption,
    fontSize: 11,
    color: '#94A3B8',
  },
  heroStatValue: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textInverse,
    marginTop: 2,
  },
  eCardTrigger: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    backgroundColor: 'rgba(20, 184, 166, 0.16)',
    borderWidth: 1,
    borderColor: 'rgba(20, 184, 166, 0.35)',
    borderRadius: RADII.md,
    paddingVertical: SPACING.xs + 2,
  },
  eCardTriggerText: {
    ...TYPOGRAPHY.bodySmall,
    fontWeight: '700',
    color: COLORS.teal100,
  },
  sectionCard: {
    backgroundColor: COLORS.surface,
    borderRadius: RADII.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    ...SHADOWS.card,
  },
  sectionTitle: {
    ...TYPOGRAPHY.h3,
    color: COLORS.textPrimary,
    marginBottom: SPACING.sm,
  },
  termDatesRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: SPACING.xs,
  },
  termLabel: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  termValue: {
    ...TYPOGRAPHY.bodySmall,
    fontWeight: '700',
    color: COLORS.textPrimary,
  },
  progressTrack: {
    height: 8,
    backgroundColor: COLORS.neutralBg,
    borderRadius: RADII.pill,
    overflow: 'hidden',
    marginBottom: SPACING.xs,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.teal600,
    borderRadius: RADII.pill,
  },
  termHint: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
  },
  termHintWarning: {
    color: COLORS.warningText,
    fontWeight: '600',
  },
  infoGrid: {
    gap: SPACING.sm,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: SPACING.md,
    paddingBottom: SPACING.xs,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  infoRowLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  infoLabel: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textMuted,
    flex: 1,
  },
  infoValue: {
    ...TYPOGRAPHY.bodySmall,
    fontWeight: '600',
    color: COLORS.textPrimary,
    flex: 1.4,
    textAlign: 'right',
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.xs,
    marginBottom: SPACING.xs + 2,
  },
  benefitText: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textSecondary,
    flex: 1,
  },
  noticeBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: SPACING.xs,
    backgroundColor: COLORS.warningBg,
    borderWidth: 1,
    borderColor: COLORS.warningBorder,
    borderRadius: RADII.md,
    padding: SPACING.sm,
    marginBottom: SPACING.md,
  },
  noticeText: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.warningText,
    flex: 1,
  },
  footerBar: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
  },
  emptyLinkedClaims: {
    ...TYPOGRAPHY.bodySmall,
    color: COLORS.textMuted,
  },
});
