import React from 'react';
import { Text, View } from 'react-native';
import { ShieldCheck } from 'lucide-react-native';
import { COLORS } from '../../../theme';
import type { Claim, Policy } from '../../../types';
import { styles } from './PolicyWalletSummary.styles';
import { usePolicyWalletSummary } from './usePolicyWalletSummary';

export interface PolicyWalletSummaryProps {
  policies: Policy[];
  claims: Claim[];
}

export const PolicyWalletSummary: React.FC<PolicyWalletSummaryProps> = ({
  policies,
  claims,
}) => {
  const {
    activeCount,
    totalCount,
    formattedTotalCoverage,
    expiringSoonCount,
    openClaimsCount,
  } = usePolicyWalletSummary(policies, claims);

  return (
    <View style={styles.heroCard}>
      <View style={styles.accentOrbTop} />
      <View style={styles.accentOrbBottom} />

      <View style={styles.topRow}>
        <View style={styles.walletBadge}>
          <ShieldCheck size={14} color={COLORS.teal500} />
          <Text style={styles.walletBadgeText}>Protection Wallet</Text>
        </View>
        <Text style={styles.totalCountText}>{totalCount} total policies</Text>
      </View>

      <Text style={styles.coverageLabel}>Active Sum Insured</Text>
      <Text style={styles.coverageValue}>{formattedTotalCoverage}</Text>

      <View style={styles.metricsRow}>
        <View style={styles.metricCell}>
          <Text style={styles.metricNumber}>{activeCount}</Text>
          <Text style={styles.metricLabel}>Active Plans</Text>
        </View>
        <View style={styles.metricDivider} />
        <View style={styles.metricCell}>
          <Text style={styles.metricNumber}>{openClaimsCount}</Text>
          <Text style={styles.metricLabel}>Open Claims</Text>
        </View>
        <View style={styles.metricDivider} />
        <View style={styles.metricCell}>
          <Text style={styles.metricNumber}>{expiringSoonCount}</Text>
          <Text style={styles.metricLabel}>Renew Soon</Text>
        </View>
      </View>
    </View>
  );
};
