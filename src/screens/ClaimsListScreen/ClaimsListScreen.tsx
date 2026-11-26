import React from 'react';
import {
  FlatList,
  ListRenderItem,
  Pressable,
  RefreshControl,
  ScrollView,
  StatusBar,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Plus } from 'lucide-react-native';
import {
  AppButton,
  AttachmentPreviewModal,
  ClaimCard,
  StateFeedback,
} from '../../components';
import { COLORS } from '../../theme';
import type { Claim } from '../../types';
import { styles } from './ClaimsListScreen.styles';
import { useClaimsListScreen } from './useClaimsListScreen';

export const ClaimsListScreen: React.FC = () => {
  const {
    listData,
    filterItems,
    emptyState,
    isRefreshing,
    isRaiseClaimDisabled,
    previewAttachment,
    keyExtractor,
    isClaimExpandedByDefault,
    setPreviewAttachment,
    handleClosePreview,
    handlePullRefresh,
    handleRaiseClaimPress,
    simulateClaimProgress,
  } = useClaimsListScreen();

  const renderHeader = () => (
    <View>
      <View style={styles.headerRow}>
        <View>
          <Text style={styles.headerTitle}>Claims Tracker</Text>
          <Text style={styles.headerSubtitle}>
            Submitted → Under review → Approved / Rejected
          </Text>
        </View>
        <AppButton
          title="Raise Claim"
          onPress={handleRaiseClaimPress}
          disabled={isRaiseClaimDisabled}
          compact
          leftIcon={<Plus size={15} color={COLORS.textInverse} />}
        />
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
                styles.filterText,
                item.isSelected && styles.filterTextActive,
              ]}
            >
              {item.label}
            </Text>
            <View
              style={[
                styles.countPill,
                item.isSelected && styles.countPillActive,
              ]}
            >
              <Text
                style={[
                  styles.countText,
                  item.isSelected && styles.countTextActive,
                ]}
              >
                {item.count}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );

  const renderClaim: ListRenderItem<Claim> = ({ item, index }) => (
    <ClaimCard
      claim={item}
      defaultExpanded={isClaimExpandedByDefault(index)}
      onSimulateNextStage={simulateClaimProgress}
      onPreviewAttachment={setPreviewAttachment}
    />
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <FlatList
        data={listData}
        keyExtractor={keyExtractor}
        renderItem={renderClaim}
        ListHeaderComponent={renderHeader()}
        ListEmptyComponent={<StateFeedback {...emptyState} />}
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

      <AttachmentPreviewModal
        attachment={previewAttachment}
        onClose={handleClosePreview}
      />
    </SafeAreaView>
  );
};
