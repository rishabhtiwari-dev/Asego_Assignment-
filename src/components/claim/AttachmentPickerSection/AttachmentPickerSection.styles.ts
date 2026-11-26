import { StyleSheet } from 'react-native';
import { COLORS, RADII, SPACING, TYPOGRAPHY } from '../../../theme';

export const styles = StyleSheet.create({
  wrapper: {
    marginBottom: SPACING.md,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xs,
  },
  label: {
    ...TYPOGRAPHY.bodySmall,
    fontWeight: '600',
    color: COLORS.textPrimary,
  },
  counterPill: {
    backgroundColor: COLORS.teal50,
    borderWidth: 1,
    borderColor: COLORS.teal100,
    borderRadius: RADII.pill,
    paddingHorizontal: SPACING.xs + 2,
    paddingVertical: 2,
  },
  counterText: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.teal700,
  },
  hintText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
    marginBottom: SPACING.sm,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: SPACING.xs,
    marginBottom: SPACING.sm,
  },
  pickerTile: {
    flex: 1,
    backgroundColor: COLORS.surface,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.teal600,
    borderRadius: RADII.md,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.xs,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
  },
  pickerTileDisabled: {
    borderColor: COLORS.border,
    opacity: 0.45,
  },
  pickerTileText: {
    ...TYPOGRAPHY.caption,
    fontWeight: '700',
    color: COLORS.teal700,
    textAlign: 'center',
  },
  listContainer: {
    gap: SPACING.xs,
  },
  attachmentCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADII.md,
    padding: SPACING.xs + 2,
    gap: SPACING.sm,
  },
  thumbnailImage: {
    width: 52,
    height: 52,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.neutralBg,
  },
  thumbnailDocBox: {
    width: 52,
    height: 52,
    borderRadius: RADII.sm,
    backgroundColor: COLORS.navy800,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  thumbnailDocExt: {
    ...TYPOGRAPHY.caption,
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.teal100,
  },
  fileDetails: {
    flex: 1,
  },
  fileName: {
    ...TYPOGRAPHY.bodySmall,
    fontWeight: '600',
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  fileMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.xs,
  },
  fileSize: {
    ...TYPOGRAPHY.caption,
    color: COLORS.textMuted,
  },
  fileTypePill: {
    backgroundColor: COLORS.surfaceMuted,
    borderRadius: RADII.sm,
    paddingHorizontal: 6,
    paddingVertical: 1,
  },
  fileTypeText: {
    ...TYPOGRAPHY.caption,
    fontSize: 10.5,
    color: COLORS.textSecondary,
  },
  removeBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.dangerBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorText: {
    ...TYPOGRAPHY.caption,
    color: COLORS.dangerText,
    marginTop: SPACING.xs,
  },
});
