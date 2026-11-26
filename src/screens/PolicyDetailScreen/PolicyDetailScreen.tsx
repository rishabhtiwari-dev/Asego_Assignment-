import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  AlertTriangle,
  CheckCircle2,
  FilePlus2,
  QrCode,
} from 'lucide-react-native';
import {
  AppButton,
  AttachmentPreviewModal,
  ClaimCard,
  DigitalPolicyCardModal,
  StateFeedback,
  StatusBadge,
} from '../../components';
import { COLORS } from '../../theme';
import { styles } from './PolicyDetailScreen.styles';
import { usePolicyDetailScreen } from './usePolicyDetailScreen';

export const PolicyDetailScreen: React.FC = () => {
  const {
    policy,
    policyClaims,
    hasNoLinkedClaims,
    linkedClaimsTitle,
    premiumLabel,
    benefitItems,
    isRaiseClaimDisabled,
    categoryLabel,
    progressWidth,
    restrictionNotice,
    termHint,
    raiseClaimButtonTitle,
    isExpiringSoon,
    formattedCoverage,
    formattedPremium,
    formattedDeductible,
    formattedStartDate,
    formattedExpiryDate,
    digitalCardVisible,
    previewAttachment,
    setPreviewAttachment,
    handleClosePreview,
    handleRaiseClaim,
    handleOpenDigitalCard,
    handleCloseDigitalCard,
    simulateClaimProgress,
  } = usePolicyDetailScreen();

  if (!policy) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <View style={styles.scrollContent}>
          <StateFeedback
            mode="error"
            title="Policy not found"
            message="This policy is no longer available in your wallet."
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroCard}>
          <View style={styles.heroTopRow}>
            <View style={styles.categoryTag}>
              <Text style={styles.categoryTagText}>{categoryLabel}</Text>
            </View>
            <StatusBadge status={policy.status} />
          </View>

          <Text style={styles.planName}>{policy.planName}</Text>
          <Text style={styles.policyNumber}>{policy.policyNumber}</Text>

          <View style={styles.heroStatsRow}>
            <View style={styles.heroStatCol}>
              <Text style={styles.heroStatLabel}>Sum Insured</Text>
              <Text style={styles.heroStatValue}>{formattedCoverage}</Text>
            </View>
            <View style={styles.heroStatCol}>
              <Text style={styles.heroStatLabel}>{premiumLabel}</Text>
              <Text style={styles.heroStatValue}>{formattedPremium}</Text>
            </View>
          </View>

          <Pressable
            onPress={handleOpenDigitalCard}
            style={styles.eCardTrigger}
          >
            <QrCode size={16} color={COLORS.teal100} />
            <Text style={styles.eCardTriggerText}>
              View & Share Digital E-Card
            </Text>
          </Pressable>
        </View>

        {restrictionNotice ? (
          <View style={styles.noticeBox}>
            <AlertTriangle size={18} color={COLORS.warningText} />
            <Text style={styles.noticeText}>{restrictionNotice}</Text>
          </View>
        ) : null}

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Coverage Period</Text>
          <View style={styles.termDatesRow}>
            <View>
              <Text style={styles.termLabel}>Start Date</Text>
              <Text style={styles.termValue}>{formattedStartDate}</Text>
            </View>
            <View>
              <Text style={styles.termLabel}>Expiry Date</Text>
              <Text style={styles.termValue}>{formattedExpiryDate}</Text>
            </View>
          </View>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: progressWidth }]} />
          </View>
          <Text
            style={[styles.termHint, isExpiringSoon && styles.termHintWarning]}
          >
            {termHint}
          </Text>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Policy Details</Text>
          <View style={styles.infoGrid}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Insurer</Text>
              <Text style={styles.infoValue}>{policy.insurerName}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Policyholder</Text>
              <Text style={styles.infoValue}>{policy.holderName}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Covered Asset / Group</Text>
              <Text style={styles.infoValue}>{policy.subjectSummary}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Nominee</Text>
              <Text style={styles.infoValue}>{policy.nomineeName}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Deductible</Text>
              <Text style={styles.infoValue}>{formattedDeductible}</Text>
            </View>
            <View style={[styles.infoRow, styles.infoRowLast]}>
              <Text style={styles.infoLabel}>24x7 TPA Helpline</Text>
              <Text style={styles.infoValue}>{policy.tpaHelpline}</Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>Key Benefits Covered</Text>
          {benefitItems.map(item => (
            <View key={item.key} style={styles.benefitRow}>
              <CheckCircle2 size={16} color={COLORS.successText} />
              <Text style={styles.benefitText}>{item.label}</Text>
            </View>
          ))}
        </View>

        <View style={styles.sectionCard}>
          <Text style={styles.sectionTitle}>{linkedClaimsTitle}</Text>
          {hasNoLinkedClaims ? (
            <Text style={styles.emptyLinkedClaims}>
              No claims filed against this policy yet.
            </Text>
          ) : (
            policyClaims.map(claim => (
              <ClaimCard
                key={claim.id}
                claim={claim}
                onSimulateNextStage={simulateClaimProgress}
                onPreviewAttachment={setPreviewAttachment}
              />
            ))
          )}
        </View>
      </ScrollView>

      <View style={styles.footerBar}>
        <AppButton
          title={raiseClaimButtonTitle}
          onPress={handleRaiseClaim}
          disabled={isRaiseClaimDisabled}
          leftIcon={<FilePlus2 size={18} color={COLORS.textInverse} />}
        />
      </View>

      <DigitalPolicyCardModal
        visible={digitalCardVisible}
        policy={policy}
        onClose={handleCloseDigitalCard}
      />

      <AttachmentPreviewModal
        attachment={previewAttachment}
        onClose={handleClosePreview}
      />
    </SafeAreaView>
  );
};
