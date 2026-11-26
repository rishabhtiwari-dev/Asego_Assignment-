import { useCallback, useMemo, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { StateFeedbackProps } from '../../components/common/StateFeedback/StateFeedback';
import { POLICY_FILTER_OPTIONS } from '../../constants';
import { useApp } from '../../store';
import type {
  Policy,
  PolicyFilterStatus,
  RootStackParamList,
  SelectableOption,
} from '../../types';

export interface PolicyFilterItem extends SelectableOption<PolicyFilterStatus> {
  count: number;
}

const keyExtractor = (item: Policy) => item.id;

type PolicyNavigationProp = NativeStackNavigationProp<RootStackParamList>;

export const usePolicyListScreen = () => {
  const navigation = useNavigation<PolicyNavigationProp>();
  const {
    session,
    policies,
    policiesLoading,
    policiesError,
    claims,
    apiSettings,
    refreshPolicies,
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] =
    useState<PolicyFilterStatus>('All');
  const [isRefreshing, setIsRefreshing] = useState(false);

  const statusCounts = useMemo(() => {
    const counts: Record<PolicyFilterStatus, number> = {
      All: policies.length,
      Active: 0,
      Expired: 0,
      Cancelled: 0,
    };
    policies.forEach(item => {
      counts[item.status] += 1;
    });
    return counts;
  }, [policies]);

  const filteredPolicies = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return policies.filter(policy => {
      const matchesStatus =
        selectedStatus === 'All' || policy.status === selectedStatus;
      if (!matchesStatus) {
        return false;
      }
      if (!normalizedQuery) {
        return true;
      }
      return policy.policyNumber.toLowerCase().includes(normalizedQuery);
    });
  }, [policies, searchQuery, selectedStatus]);

  const handlePullRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await refreshPolicies();
    } finally {
      setIsRefreshing(false);
    }
  }, [refreshPolicies]);

  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedStatus('All');
  }, []);

  const handleSelectPolicy = useCallback(
    (policy: Policy) => {
      navigation.navigate('PolicyDetail', { policyId: policy.id });
    },
    [navigation],
  );

  const handleOpenSettings = useCallback(() => {
    navigation.navigate('MainTabs', { screen: 'ProfileTab' });
  }, [navigation]);

  const hasActiveFilter =
    searchQuery.trim().length > 0 || selectedStatus !== 'All';

  const handleClearSearch = useCallback(() => {
    setSearchQuery('');
  }, []);

  const firstName = session?.user.name.split(' ')[0] ?? 'Customer';

  const showInitialSkeleton =
    policiesLoading && !isRefreshing && policies.length === 0;
  const listData = showInitialSkeleton || policiesError ? [] : filteredPolicies;

  const isSimulatedMode = apiSettings.simulationOverride !== 'normal';
  const apiModeLabel = isSimulatedMode
    ? `Sim: ${apiSettings.simulationOverride}`
    : apiSettings.mode === 'json-server'
    ? 'json-server'
    : 'Mock JSON';

  const noMatchMessage = `No policies matched "${
    searchQuery.trim() || selectedStatus
  }". Try clearing your search or status filter.`;

  const filterItems = useMemo<PolicyFilterItem[]>(
    () =>
      POLICY_FILTER_OPTIONS.map(status => ({
        key: status,
        label: status,
        count: statusCounts[status],
        isSelected: selectedStatus === status,
        onPress: () => setSelectedStatus(status),
      })),
    [selectedStatus, statusCounts],
  );

  const emptyState = useMemo<StateFeedbackProps | null>(() => {
    if (showInitialSkeleton) {
      return {
        mode: 'loading',
        loadingLabel: 'Loading policies from wallet API...',
      };
    }
    if (policiesError) {
      return {
        mode: 'error',
        title: 'Could not load policies',
        message: policiesError,
        actionLabel: 'Retry Sync',
        onAction: refreshPolicies,
      };
    }
    if (policies.length === 0) {
      return {
        mode: 'empty',
        title: 'No policies in your wallet',
        message:
          'There are currently no insurance policies linked to your account. Pull down or tap Refresh to sync again.',
        actionLabel: 'Refresh Wallet',
        onAction: refreshPolicies,
      };
    }
    if (hasActiveFilter) {
      return {
        mode: 'empty',
        title: 'No matching policies',
        message: noMatchMessage,
        actionLabel: 'Clear Filters',
        onAction: handleClearFilters,
      };
    }
    return null;
  }, [
    handleClearFilters,
    hasActiveFilter,
    noMatchMessage,
    policies.length,
    policiesError,
    refreshPolicies,
    showInitialSkeleton,
  ]);

  return {
    greetingLabel: `Welcome back, ${firstName}`,
    policies,
    claims,
    listData,
    filterItems,
    emptyState,
    isRefreshing,
    searchQuery,
    showClearSearch: searchQuery.length > 0,
    sectionCountLabel: `Showing ${filteredPolicies.length} of ${policies.length}`,
    isSimulatedMode,
    apiModeLabel,
    keyExtractor,
    setSearchQuery,
    handleClearSearch,
    handlePullRefresh,
    handleSelectPolicy,
    handleOpenSettings,
  };
};
