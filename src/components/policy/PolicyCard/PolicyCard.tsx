import React from 'react';
import { Pressable, Text, View } from 'react-native';
import {
  AlertCircle,
  Car,
  ChevronRight,
  HeartPulse,
  Plane,
  Smartphone,
} from 'lucide-react-native';
import { COLORS } from '../../../theme';
import type { Policy, PolicyCategory } from '../../../types';
import { StatusBadge } from '../../common/StatusBadge/StatusBadge';
import { styles } from './PolicyCard.styles';
import { usePolicyCard } from './usePolicyCard';

export interface PolicyCardProps {
  policy: Policy;
  onPress: (policy: Policy) => void;
}

const renderCategoryIcon = (category: PolicyCategory, color: string) => {
  switch (category) {
    case 'Travel':
      return <Plane size={18} color={color} />;
    case 'Health':
      return <HeartPulse size={18} color={color} />;
    case 'Gadget':
      return <Smartphone size={18} color={color} />;
    case 'Motor':
    default:
      return <Car size={18} color={color} />;
  }
};

export const PolicyCard: React.FC<PolicyCardProps> = ({ policy, onPress }) => {
  const {
    categoryVisual,
    expiryLabel,
    expiringMessage,
    handlePress,
    isExpiringSoon,
    formattedCoverage,
    formattedExpiry,
  } = usePolicyCard(policy, onPress);

  return (
    <Pressable
      onPress={handlePress}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <View style={styles.topRow}>
        <View style={styles.categoryRow}>
          <View
            style={[
              styles.categoryIconBox,
              { backgroundColor: categoryVisual.backgroundColor },
            ]}
          >
            {renderCategoryIcon(policy.category, categoryVisual.accentColor)}
          </View>
          <View style={styles.policyNumberPill}>
            <Text style={styles.policyNumberText}>{policy.policyNumber}</Text>
          </View>
        </View>

        <View style={styles.badgesRow}>
          <StatusBadge status={policy.status} />
        </View>
      </View>

      <Text style={styles.planName} numberOfLines={1}>
        {policy.planName}
      </Text>
      <Text style={styles.subjectSummary} numberOfLines={1}>
        {policy.subjectSummary}
      </Text>

      <View style={styles.divider} />

      <View style={styles.footerRow}>
        <View style={styles.statBlock}>
          <Text style={styles.statLabel}>Coverage</Text>
          <Text style={styles.statValue}>{formattedCoverage}</Text>
        </View>
        <View style={styles.statBlock}>
          <Text style={styles.statLabel}>{expiryLabel}</Text>
          <Text style={styles.statValue}>{formattedExpiry}</Text>
        </View>
        <View style={styles.chevronWrap}>
          <ChevronRight size={17} color={COLORS.textSecondary} />
        </View>
      </View>

      {isExpiringSoon ? (
        <View style={styles.expiringBanner}>
          <AlertCircle size={14} color={COLORS.warningText} />
          <Text style={styles.expiringText}>{expiringMessage}</Text>
        </View>
      ) : null}
    </Pressable>
  );
};
