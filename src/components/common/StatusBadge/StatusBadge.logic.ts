import { COLORS } from '../../../theme';
import type { ClaimStatus, PolicyStatus } from '../../../types';

export type BadgeStatus = PolicyStatus | ClaimStatus | 'Expiring Soon';

export interface StatusStyleConfig {
  textColor: string;
  backgroundColor: string;
  borderColor: string;
  dotColor: string;
}

export const getStatusBadgeStyle = (status: BadgeStatus): StatusStyleConfig => {
  switch (status) {
    case 'Active':
    case 'Approved':
      return {
        textColor: COLORS.successText,
        backgroundColor: COLORS.successBg,
        borderColor: COLORS.successBorder,
        dotColor: COLORS.successText,
      };
    case 'Submitted':
      return {
        textColor: COLORS.infoText,
        backgroundColor: COLORS.infoBg,
        borderColor: COLORS.infoBorder,
        dotColor: COLORS.infoText,
      };
    case 'Under review':
    case 'Expiring Soon':
      return {
        textColor: COLORS.warningText,
        backgroundColor: COLORS.warningBg,
        borderColor: COLORS.warningBorder,
        dotColor: COLORS.warningText,
      };
    case 'Cancelled':
    case 'Rejected':
      return {
        textColor: COLORS.dangerText,
        backgroundColor: COLORS.dangerBg,
        borderColor: COLORS.dangerBorder,
        dotColor: COLORS.dangerText,
      };
    case 'Expired':
    default:
      return {
        textColor: COLORS.neutralText,
        backgroundColor: COLORS.neutralBg,
        borderColor: COLORS.neutralBorder,
        dotColor: COLORS.neutralText,
      };
  }
};
