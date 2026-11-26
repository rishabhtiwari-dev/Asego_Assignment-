import React from 'react';
import {
  FlatList,
  ListRenderItem,
  Pressable,
  RefreshControl,
  ScrollView,
  StatusBar,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, X } from 'lucide-react-native';
import {
  PolicyCard,
  PolicyWalletSummary,
  StateFeedback,
} from '../../components';
import { COLORS } from '../../theme';
import type { Policy } from '../../types';
import { styles } from './PolicyListScreen.styles';
import { usePolicyListScreen } from './usePolicyListScreen';

export const PolicyListScreen: React.FC = () => {
  const {
    greetingLabel,
    policies,
    claims,
    listData,
    filterItems,
    emptyState,
    isRefreshing,
    searchQuery,
    showClearSearch,
    sectionCountLabel,
    isSimulatedMode,
    apiModeLabel,
    keyExtractor,
    setSearchQuery,
    handleClearSearch,
    handlePullRefresh,
    handleSelectPolicy,
    handleOpenSettings,
  } = usePolicyListScreen();

  const renderListHeader = () => (
    <View>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.greetingCaption}>{greetingLabel}</Text>
          <Text style={styles.headerTitle}>My Policy Wallet</Text>
        </View>
        <Pressable
          onPress={handleOpenSettings}
          style={[styles.modeChip, isSimulatedMode && styles.modeChipWarning]}
        >
          <Text
            style={[
              styles.modeChipText,
              isSimulatedMode && styles.modeChipTextWarning,
            ]}
          >
            {apiModeLabel}
          </Text>
        </Pressable>
      </View>

      <PolicyWalletSummary policies={policies} claims={claims} />

      <View style={styles.searchBox}>
        <Search size={18} color={COLORS.textMuted} />
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search by policy number (e.g. POL-TRV)"
          placeholderTextColor={COLORS.textMuted}
          autoCapitalize="characters"
          autoCorrect={false}
          style={styles.searchInput}
        />
        {showClearSearch ? (
          <Pressable onPress={handleClearSearch} style={styles.clearSearchBtn}>
            <X size={16} color={COLORS.textMuted} />
          </Pressable>
        ) : null}
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterRow}
      >
        {filterItems.map(item => (
          <Pressable
            key={item.key}
            onPress={item.onPress}
            style={[styles.filterPill, item.isSelected && styles.filterPillActive]}
          >
            <Text
              style={[
                styles.filterPillText,
                item.isSelected && styles.filterPillTextActive,
              ]}
            >
              {item.label}
            </Text>
            <View
              style={[
                styles.filterCountBadge,
                item.isSelected && styles.filterCountBadgeActive,
              ]}
            >
              <Text
                style={[
                  styles.filterCountText,
                  item.isSelected && styles.filterCountTextActive,
                ]}
              >
                {item.count}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.sectionRow}>
        <Text style={styles.sectionTitle}>Policies</Text>
        <Text style={styles.sectionCount}>{sectionCountLabel}</Text>
      </View>
    </View>
  );

  const renderPolicy: ListRenderItem<Policy> = ({ item }) => (
    <PolicyCard policy={item} onPress={handleSelectPolicy} />
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <FlatList
        data={listData}
        keyExtractor={keyExtractor}
        renderItem={renderPolicy}
        ListHeaderComponent={renderListHeader()}
        ListEmptyComponent={
          emptyState ? <StateFeedback {...emptyState} /> : undefined
        }
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handlePullRefresh}
            tintColor={COLORS.teal600}
            colors={[COLORS.teal600]}
          />
        }
      />
    </SafeAreaView>
  );
};
