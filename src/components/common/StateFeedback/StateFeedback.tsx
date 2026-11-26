import React from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { AlertTriangle, Inbox, RefreshCw } from 'lucide-react-native';
import { COLORS } from '../../../theme';
import { AppButton } from '../AppButton/AppButton';
import { SKELETON_CARD_ITEMS, StateFeedbackMode } from './StateFeedback.logic';
import { styles } from './StateFeedback.styles';
import { useStateFeedback } from './useStateFeedback';

export interface StateFeedbackProps {
  mode: StateFeedbackMode;
  title?: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
  loadingLabel?: string;
}

export const StateFeedback: React.FC<StateFeedbackProps> = ({
  mode,
  title,
  message,
  actionLabel,
  onAction,
  loadingLabel = 'Syncing with PolicyPocket...',
}) => {
  const {
    isLoading,
    isError,
    resolvedTitle,
    resolvedMessage,
    resolvedActionLabel,
    showAction,
    actionVariant,
    actionIconColor,
  } = useStateFeedback(mode, title, message, actionLabel, onAction);

  if (isLoading) {
    return (
      <View style={styles.skeletonList}>
        <View style={styles.loadingBanner}>
          <ActivityIndicator size="small" color={COLORS.teal600} />
          <Text style={styles.loadingBannerText}>{loadingLabel}</Text>
        </View>
        {SKELETON_CARD_ITEMS.map(item => (
          <View key={item} style={styles.skeletonCard}>
            <View style={styles.skeletonTopRow}>
              <View style={styles.skeletonLineShort} />
              <View style={styles.skeletonPill} />
            </View>
            <View style={styles.skeletonTitle} />
            <View style={styles.skeletonBottomRow}>
              <View style={styles.skeletonStat} />
              <View style={styles.skeletonStat} />
            </View>
          </View>
        ))}
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={isError ? styles.iconCircleError : styles.iconCircleEmpty}>
        {isError ? (
          <AlertTriangle size={26} color={COLORS.dangerText} />
        ) : (
          <Inbox size={26} color={COLORS.teal700} />
        )}
      </View>

      <Text style={styles.title}>{resolvedTitle}</Text>
      <Text style={styles.message}>{resolvedMessage}</Text>

      {showAction && onAction ? (
        <AppButton
          title={resolvedActionLabel}
          onPress={onAction}
          variant={actionVariant}
          compact
          leftIcon={<RefreshCw size={15} color={actionIconColor} />}
          style={styles.actionButton}
        />
      ) : null}
    </View>
  );
};
