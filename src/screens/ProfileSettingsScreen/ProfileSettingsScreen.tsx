import React from 'react';
import { Pressable, ScrollView, StatusBar, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LogOut, ServerCog, UserCheck } from 'lucide-react-native';
import { AppButton, AppInput } from '../../components';
import { COLORS } from '../../theme';
import type { SelectableOption } from '../../types';
import { styles } from './ProfileSettingsScreen.styles';
import { useProfileSettingsScreen } from './useProfileSettingsScreen';

export const ProfileSettingsScreen: React.FC = () => {
  const {
    profile,
    serverUrlDraft,
    applying,
    showServerUrlInput,
    modeOptions,
    simulationOptions,
    delayOptions,
    setServerUrlDraft,
    handleSaveServerUrl,
    handleLogoutPress,
  } = useProfileSettingsScreen();

  const renderSegmentRow = (options: SelectableOption<string | number>[]) => (
    <View style={styles.segmentRow}>
      {options.map(option => (
        <Pressable
          key={option.key}
          disabled={applying}
          onPress={option.onPress}
          style={[styles.segmentBtn, option.isSelected && styles.segmentBtnActive]}
        >
          <Text
            style={[
              styles.segmentText,
              option.isSelected && styles.segmentTextActive,
            ]}
          >
            {option.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.screenTitle}>Account & API Lab</Text>

        <View style={styles.profileHero}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarText}>{profile.initials}</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={styles.profileName}>{profile.name}</Text>
            <Text style={styles.profileEmail}>{profile.email}</Text>
            <View style={styles.customerIdChip}>
              <Text style={styles.customerIdText}>
                {profile.customerIdLabel}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardTitleRow}>
            <UserCheck size={18} color={COLORS.teal700} />
            <Text style={styles.cardTitle}>Customer Profile</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>Phone</Text>
            <Text style={styles.metaValue}>{profile.phone}</Text>
          </View>
          <View style={styles.metaRow}>
            <Text style={styles.metaLabel}>City</Text>
            <Text style={styles.metaValue}>{profile.city}</Text>
          </View>
          <View style={[styles.metaRow, styles.metaRowLast]}>
            <Text style={styles.metaLabel}>Member Since</Text>
            <Text style={styles.metaValue}>{profile.memberSince}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardTitleRow}>
            <ServerCog size={18} color={COLORS.teal700} />
            <Text style={styles.cardTitle}>Mock API & State Simulator</Text>
          </View>
          <Text style={styles.cardSubtitle}>
            Test Loading, Error, Empty states or switch between bundled delayed
            JSON and a running json-server instance ("npm run api").
          </Text>

          <Text style={styles.optionLabel}>API Source</Text>
          {renderSegmentRow(modeOptions)}

          {showServerUrlInput ? (
            <View style={styles.urlRow}>
              <AppInput
                label="json-server Base URL"
                value={serverUrlDraft}
                onChangeText={setServerUrlDraft}
                autoCapitalize="none"
                autoCorrect={false}
                placeholder="http://10.0.2.2:3001"
              />
              <AppButton
                title="Apply & Sync Server"
                onPress={handleSaveServerUrl}
                loading={applying}
                variant="outline"
                compact
              />
            </View>
          ) : null}

          <Text style={styles.optionLabel}>API Response State</Text>
          {renderSegmentRow(simulationOptions)}

          <Text style={styles.optionLabel}>Simulated Latency</Text>
          {renderSegmentRow(delayOptions)}
        </View>

        <View style={styles.logoutWrap}>
          <AppButton
            title="Log Out & Clear State"
            onPress={handleLogoutPress}
            variant="danger"
            leftIcon={<LogOut size={17} color={COLORS.dangerText} />}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
