import { useCallback, useMemo, useState } from 'react';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  EXPIRING_SOON_THRESHOLD_DAYS,
  POLICY_CATEGORY_LABELS,
} from '../../constants';
import { useApp } from '../../store';
import type { ClaimAttachment, RootStackParamList } from '../../types';
import {
  formatCurrencyINR,
  formatDisplayDate,
  getDaysUntilExpiry,
  getPolicyTermProgress,
} from '../../utils';

type DetailRouteProp = RouteProp<RootStackParamList, 'PolicyDetail'>;
type DetailNavProp = NativeStackNavigationProp<RootStackParamList>;

export const usePolicyDetailScreen = () => {
  const route = useRoute<DetailRouteProp>();
  const navigation = useNavigation<DetailNavProp>();
  const { policies, claims, simulateClaimProgress } = useApp();

  const [digitalCardVisible, setDigitalCardVisible] = useState(false);
  const [previewAttachment, setPreviewAttachment] =
    useState<ClaimAttachment | null>(null);

  const policy = useMemo(
    () => policies.find(item => item.id === route.params.policyId) ?? null,
    [policies, route.params.policyId],
  );

  const policyClaims = useMemo(
    () => (policy ? claims.filter(claim => claim.policyId === policy.id) : []),
    [claims, policy],
  );

  const termProgress = useMemo(
    () =>
      policy ? getPolicyTermProgress(policy.startDate, policy.expiryDate) : 0,
    [policy],
  );

  const daysRemaining = useMemo(
    () => (policy ? getDaysUntilExpiry(policy.expiryDate) : 0),
    [policy],
  );

  const isExpiringSoon =
    policy?.status === 'Active' &&
    daysRemaining >= 0 &&
    daysRemaining <= EXPIRING_SOON_THRESHOLD_DAYS;

  const canRaiseClaim = policy?.status === 'Active';

  const formattedCoverage = policy
    ? formatCurrencyINR(policy.coverageAmount)
    : '₹0';
  const formattedPremium = policy
    ? formatCurrencyINR(policy.premiumAmount)
    : '₹0';
  const formattedDeductible = policy
    ? formatCurrencyINR(policy.deductible)
    : '₹0';
  const formattedStartDate = policy ? formatDisplayDate(policy.startDate) : '—';
  const formattedExpiryDate = policy
    ? formatDisplayDate(policy.expiryDate)
    : '—';

  const categoryLabel = policy ? POLICY_CATEGORY_LABELS[policy.category] : '';
  const progressWidth = `${Math.round(termProgress * 100)}%` as const;

  const restrictionNotice = useMemo(() => {
    if (!policy || canRaiseClaim) {
      return null;
    }
    if (policy.status === 'Cancelled') {
      return (
        policy.cancellationReason ||
        'This policy was cancelled. New claims cannot be submitted.'
      );
    }
    return 'This policy has expired. You can review past claims below, or contact Asego support to renew.';
  }, [canRaiseClaim, policy]);

  const termHint = useMemo(() => {
    if (!policy) {
      return '';
    }
    if (policy.status !== 'Active') {
      return `Policy status: ${policy.status}`;
    }
    if (daysRemaining < 0) {
      return 'Policy term ended';
    }
    return `${daysRemaining} day${
      daysRemaining === 1 ? '' : 's'
    } remaining in current policy term`;
  }, [daysRemaining, policy]);

  const raiseClaimButtonTitle = canRaiseClaim
    ? 'Raise a Claim'
    : `Claims Unavailable (${policy?.status ?? 'Unavailable'})`;

  const handleClosePreview = useCallback(() => {
    setPreviewAttachment(null);
  }, []);

  const handleRaiseClaim = useCallback(() => {
    if (!policy || !canRaiseClaim) {
      return;
    }
    navigation.navigate('RaiseClaim', { policyId: policy.id });
  }, [canRaiseClaim, navigation, policy]);

  const handleOpenDigitalCard = useCallback(() => {
    setDigitalCardVisible(true);
  }, []);

  const handleCloseDigitalCard = useCallback(() => {
    setDigitalCardVisible(false);
  }, []);

  const benefitItems = useMemo(
    () =>
      (policy?.benefits ?? []).map((benefit, index) => ({
        key: `${index}-${benefit}`,
        label: benefit,
      })),
    [policy?.benefits],
  );

  return {
    policy,
    policyClaims,
    hasNoLinkedClaims: policyClaims.length === 0,
    linkedClaimsTitle: `Claims Under This Policy (${policyClaims.length})`,
    premiumLabel: `Premium (${policy?.billingFrequency ?? ''})`,
    benefitItems,
    isRaiseClaimDisabled: !canRaiseClaim,
    categoryLabel,
    progressWidth,
    restrictionNotice,
    termHint,
    raiseClaimButtonTitle,
    isExpiringSoon,
    canRaiseClaim,
    formattedCoverage,
    formattedPremium,
    formattedDeductible,
    formattedStartDate,
    formattedExpiryDate,
    digitalCardVisible,
    previewAttachment,
    setPreviewAttachment,
    handleClosePreview,
    handleRaiseClaim,
    handleOpenDigitalCard,
    handleCloseDigitalCard,
    simulateClaimProgress,
  };
};
