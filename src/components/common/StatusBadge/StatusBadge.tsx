import React from 'react';
import { Text, View } from 'react-native';
import type { BadgeStatus } from './StatusBadge.logic';
import { styles } from './StatusBadge.styles';
import { useStatusBadge } from './useStatusBadge';

export interface StatusBadgeProps {
  status: BadgeStatus;
  labelOverride?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  labelOverride,
}) => {
  const { colors, label } = useStatusBadge(status, labelOverride);

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: colors.backgroundColor,
          borderColor: colors.borderColor,
        },
      ]}
    >
      <View style={[styles.dot, { backgroundColor: colors.dotColor }]} />
      <Text style={[styles.label, { color: colors.textColor }]}>{label}</Text>
    </View>
  );
};
