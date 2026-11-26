import { useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { StateFeedbackProps } from '../../components/common/StateFeedback/StateFeedback';
import { CLAIM_FILTER_OPTIONS } from '../../constants';
import { useApp } from '../../store';
import type {
  Claim,
  ClaimAttachment,
  ClaimFilterStatus,
  RootStackParamList,
  SelectableOption,
} from '../../types';

export interface ClaimFilterItem extends SelectableOption<ClaimFilterStatus> {
  count: number;
}

const keyExtractor = (item: Claim) => item.id;
const isClaimExpandedByDefault = (index: number) => index === 0;

type ClaimsNavProp = NativeStackNavigationProp<RootStackParamList>;

export const useClaimsListScreen = () => {
  const navigation = useNavigation<ClaimsNavProp>();
  const {
    claims,
    claimsLoading,
    claimsError,
    policies,
    refreshClaims,
    simulateClaimProgress,
  } = useApp();

  const [selectedStatus, setSelectedStatus] =
    useState<ClaimFilterStatus>('All');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [previewAttachment, setPreviewAttachment] =
    useState<ClaimAttachment | null>(null);

  const statusCounts = useMemo(() => {
    const counts: Record<ClaimFilterStatus, number> = {
      All: claims.length,
      Submitted: 0,
      'Under review': 0,
      Approved: 0,
      Rejected: 0,
    };
    claims.forEach(item => {
      counts[item.status] += 1;
    });
    return counts;
  }, [claims]);

  const filteredClaims = useMemo(() => {
    if (selectedStatus === 'All') {
      return claims;
    }
    return claims.filter(item => item.status === selectedStatus);
  }, [claims, selectedStatus]);

  const hasActivePolicy = useMemo(
    () => policies.some(item => item.status === 'Active'),
    [policies],
  );

  const handlePullRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await refreshClaims();
    } finally {
      setIsRefreshing(false);
    }
  }, [refreshClaims]);

  const handleRaiseClaimPress = useCallback(() => {
    navigation.navigate('RaiseClaim', {});
  }, [navigation]);

  const handleClearFilter = useCallback(() => {
    setSelectedStatus('All');
  }, []);

  const handleClosePreview = useCallback(() => {
    setPreviewAttachment(null);
  }, []);

  const showInitialSkeleton =
    claimsLoading && !isRefreshing && claims.length === 0;
  const listData = showInitialSkeleton || claimsError ? [] : filteredClaims;

  const filterItems = useMemo<ClaimFilterItem[]>(
    () =>
      CLAIM_FILTER_OPTIONS.map(status => ({
        key: status,
        label: status,
        count: statusCounts[status],
        isSelected: selectedStatus === status,
        onPress: () => setSelectedStatus(status),
      })),
    [selectedStatus, statusCounts],
  );

  const emptyState = useMemo<StateFeedbackProps>(() => {
    if (showInitialSkeleton) {
      return {
        mode: 'loading',
        loadingLabel: 'Loading claim timelines...',
      };
    }
    if (claimsError) {
      return {
        mode: 'error',
        title: 'Could not load claims',
        message: claimsError,
        actionLabel: 'Retry',
        onAction: refreshClaims,
      };
    }
    if (claims.length === 0) {
      return {
        mode: 'empty',
        title: 'No claims filed yet',
        message:
          'Your submitted claims and real-time status timelines will appear here.',
        actionLabel: hasActivePolicy ? 'Raise First Claim' : 'Refresh',
        onAction: hasActivePolicy ? handleRaiseClaimPress : refreshClaims,
      };
    }
    return {
      mode: 'empty',
      title: `No ${selectedStatus} claims`,
      message: 'Try switching status filter to view other claims.',
      actionLabel: 'Show All Claims',
      onAction: handleClearFilter,
    };
  }, [
    claims.length,
    claimsError,
    handleClearFilter,
    handleRaiseClaimPress,
    hasActivePolicy,
    refreshClaims,
    selectedStatus,
    showInitialSkeleton,
  ]);

  return {
    listData,
    filterItems,
    emptyState,
    isRefreshing,
    isRaiseClaimDisabled: !hasActivePolicy,
    previewAttachment,
    keyExtractor,
    isClaimExpandedByDefault,
    setPreviewAttachment,
    handleClosePreview,
    handlePullRefresh,
    handleRaiseClaimPress,
    simulateClaimProgress,
  };
};
