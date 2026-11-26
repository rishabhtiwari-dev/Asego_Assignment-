import { useCallback, useMemo } from 'react';
import { Share } from 'react-native';
import type { Policy } from '../../../types';
import { formatCurrencyINR, formatDisplayDate } from '../../../utils';

export const useDigitalPolicyCardModal = (policy: Policy | null) => {
  const formatted = useMemo(
    () => ({
      coverage: policy ? formatCurrencyINR(policy.coverageAmount) : '—',
      startDate: formatDisplayDate(policy?.startDate),
      expiryDate: formatDisplayDate(policy?.expiryDate),
    }),
    [policy],
  );

  const handleSharePolicy = useCallback(async () => {
    if (!policy) {
      return;
    }
    const message = [
      `Asego PolicyPocket Digital Card`,
      `Plan: ${policy.planName}`,
      `Policy No: ${policy.policyNumber}`,
      `Status: ${policy.status}`,
      `Policyholder: ${policy.holderName}`,
      `Coverage: ${formatted.coverage}`,
      `Valid: ${formatted.startDate} – ${formatted.expiryDate}`,
      `24x7 TPA Helpline: ${policy.tpaHelpline}`,
    ].join('\n');

    await Share.share({
      title: `Policy Card - ${policy.policyNumber}`,
      message,
    });
  }, [formatted, policy]);

  return {
    formatted,
    handleSharePolicy,
  };
};
