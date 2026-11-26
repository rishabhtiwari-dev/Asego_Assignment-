import { StyleSheet } from 'react-native';
import { COLORS, SPACING, TYPOGRAPHY } from '../../../theme';

export const styles = StyleSheet.create({
  container: {
    paddingTop: SPACING.xs,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  railColumn: {
    width: 28,
    alignItems: 'center',
  },
  nodeCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotInner: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
  },
  connector: {
    width: 2,
    flex: 1,
    minHeight: 20,
    marginVertical: 3,
  },
  contentColumn: {
    flex: 1,
    paddingLeft: SPACING.xs + 2,
    paddingBottom: SPACING.sm + 2,
  },
  lastContentColumn: {
    paddingBottom: 2,
  },
  stageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: SPACING.xs,
    marginBottom: 2,
  },
  stageTitle: {
    ...TYPOGRAPHY.bodySmall,
    fontWeight: '700',
  },
  stageTime: {
    ...TYPOGRAPHY.caption,
    fontSize: 11,
    color: COLORS.textMuted,
  },
  stageNote: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textSecondary,
    lineHeight: 17,
  },
});
