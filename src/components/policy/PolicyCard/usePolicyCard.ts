import { useCallback, useMemo } from 'react';
import { COLORS } from '../../../theme';
import { EXPIRING_SOON_THRESHOLD_DAYS } from '../../../constants';
import type { Policy, PolicyCategory } from '../../../types';
import {
  formatCompactINR,
  formatDisplayDate,
  getDaysUntilExpiry,
} from '../../../utils';

export interface CategoryVisual {
  accentColor: string;
  backgroundColor: string;
  label: string;
}

export const getCategoryVisual = (category: PolicyCategory): CategoryVisual => {
  switch (category) {
    case 'Travel':
      return {
        accentColor: COLORS.travelAccent,
        backgroundColor: COLORS.travelBg,
        label: 'Travel',
      };
    case 'Health':
      return {
        accentColor: COLORS.healthAccent,
        backgroundColor: COLORS.healthBg,
        label: 'Health',
      };
    case 'Gadget':
      return {
        accentColor: COLORS.gadgetAccent,
        backgroundColor: COLORS.gadgetBg,
        label: 'Gadget',
      };
    case 'Motor':
    default:
      return {
        accentColor: COLORS.motorAccent,
        backgroundColor: COLORS.motorBg,
        label: 'Motor',
      };
  }
};

export const usePolicyCard = (
  policy: Policy,
  onPress: (policy: Policy) => void,
) => {
  const categoryVisual = useMemo(
    () => getCategoryVisual(policy.category),
    [policy.category],
  );

  const daysRemaining = useMemo(
    () => getDaysUntilExpiry(policy.expiryDate),
    [policy.expiryDate],
  );

  const isExpiringSoon =
    policy.status === 'Active' &&
    daysRemaining >= 0 &&
    daysRemaining <= EXPIRING_SOON_THRESHOLD_DAYS;

  const formattedCoverage = useMemo(
    () => formatCompactINR(policy.coverageAmount),
    [policy.coverageAmount],
  );

  const formattedExpiry = useMemo(
    () => formatDisplayDate(policy.expiryDate),
    [policy.expiryDate],
  );

  const expiryLabel =
    policy.status === 'Expired' ? 'Expired On' : 'Valid Until';

  const expiringMessage =
    daysRemaining === 0
      ? 'Expires today — renew soon'
      : `Expiring in ${daysRemaining} day${daysRemaining === 1 ? '' : 's'}`;

  const handlePress = useCallback(() => {
    onPress(policy);
  }, [onPress, policy]);

  return {
    categoryVisual,
    expiryLabel,
    expiringMessage,
    handlePress,
    daysRemaining,
    isExpiringSoon,
    formattedCoverage,
    formattedExpiry,
  };
};
