import { useMemo } from 'react';
import { EXPIRING_SOON_THRESHOLD_DAYS } from '../../../constants';
import type { Claim, Policy } from '../../../types';
import { formatCompactINR, getDaysUntilExpiry } from '../../../utils';

export const usePolicyWalletSummary = (policies: Policy[], claims: Claim[]) => {
  return useMemo(() => {
    const activePolicies = policies.filter(p => p.status === 'Active');
    const totalActiveCoverage = activePolicies.reduce(
      (sum, item) => sum + item.coverageAmount,
      0,
    );
    const expiringSoonCount = activePolicies.filter(item => {
      const days = getDaysUntilExpiry(item.expiryDate);
      return days >= 0 && days <= EXPIRING_SOON_THRESHOLD_DAYS;
    }).length;
    const openClaimsCount = claims.filter(
      c => c.status === 'Submitted' || c.status === 'Under review',
    ).length;

    return {
      activeCount: activePolicies.length,
      totalCount: policies.length,
      formattedTotalCoverage: formatCompactINR(totalActiveCoverage),
      expiringSoonCount,
      openClaimsCount,
    };
  }, [claims, policies]);
};
