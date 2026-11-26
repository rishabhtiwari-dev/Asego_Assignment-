import React from 'react';
import {
  KeyboardAvoidingView,
  Pressable,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import DateTimePicker from '@react-native-community/datetimepicker';
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  IndianRupee,
  Send,
} from 'lucide-react-native';
import {
  AppButton,
  AppInput,
  AttachmentPickerSection,
  AttachmentPreviewModal,
  StateFeedback,
} from '../../components';
import { COLORS } from '../../theme';
import { styles } from './RaiseClaimScreen.styles';
import { useRaiseClaimScreen } from './useRaiseClaimScreen';

export const RaiseClaimScreen: React.FC = () => {
  const {
    hasNoActivePolicies,
    keyboardBehavior,
    policyOptions,
    claimTypeOptions,
    incidentDate,
    formattedIncidentDate,
    isIosPickerVisible,
    maxIncidentDate,
    estimatedAmountText,
    description,
    descriptionCounter,
    documents,
    fieldErrors,
    submitError,
    submitting,
    previewAttachment,
    setPreviewAttachment,
    handleClosePreview,
    handleOpenDatePicker,
    handleDateChange,
    handleAmountChange,
    handleDescriptionChange,
    handleDocumentsChange,
    handleSubmitClaim,
  } = useRaiseClaimScreen();

  if (hasNoActivePolicies) {
    return (
      <SafeAreaView style={styles.safeArea} edges={['bottom']}>
        <View style={styles.scrollContent}>
          <StateFeedback
            mode="empty"
            title="No active policies eligible"
            message="You need at least one Active policy in your wallet to raise a new claim."
          />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['bottom']}>
      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={keyboardBehavior}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {submitError ? (
            <View style={styles.submitErrorBanner}>
              <AlertCircle size={18} color={COLORS.dangerText} />
              <Text style={styles.submitErrorText}>{submitError}</Text>
            </View>
          ) : null}

          <View style={styles.sectionCard}>
            <Text style={styles.fieldLabel}>Select Active Policy *</Text>
            {policyOptions.map(item => (
              <Pressable
                key={item.key}
                onPress={item.onPress}
                style={[
                  styles.policyChip,
                  item.isSelected && styles.policyChipActive,
                ]}
              >
                <View>
                  <Text style={styles.policyChipPlan}>{item.label}</Text>
                  <Text style={styles.policyChipNumber}>
                    {item.policyNumber}
                  </Text>
                </View>
                {item.isSelected ? (
                  <CheckCircle2 size={18} color={COLORS.teal600} />
                ) : null}
              </Pressable>
            ))}
            {fieldErrors.policyId ? (
              <Text style={styles.errorText}>{fieldErrors.policyId}</Text>
            ) : null}
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.fieldLabel}>Claim Type *</Text>
            <View style={styles.chipWrap}>
              {claimTypeOptions.map(option => (
                <Pressable
                  key={option.key}
                  onPress={option.onPress}
                  style={[
                    styles.choiceChip,
                    option.isSelected && styles.choiceChipActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.choiceChipText,
                      option.isSelected && styles.choiceChipTextActive,
                    ]}
                  >
                    {option.label}
                  </Text>
                </Pressable>
              ))}
            </View>
            {fieldErrors.claimType ? (
              <Text style={styles.errorText}>{fieldErrors.claimType}</Text>
            ) : null}
          </View>

          <View style={styles.sectionCard}>
            <Text style={styles.fieldLabel}>Incident Date *</Text>
            <Pressable
              onPress={handleOpenDatePicker}
              style={styles.dateFieldButton}
            >
              <View style={styles.dateFieldLeft}>
                <Calendar size={18} color={COLORS.teal700} />
                <Text style={styles.dateValueText}>
                  {formattedIncidentDate}
                </Text>
              </View>
              <Text style={styles.dateChangeHint}>Select Date</Text>
            </Pressable>
            {fieldErrors.incidentDate ? (
              <Text style={styles.errorText}>{fieldErrors.incidentDate}</Text>
            ) : null}

            {isIosPickerVisible ? (
              <DateTimePicker
                value={incidentDate}
                mode="date"
                display="inline"
                maximumDate={maxIncidentDate}
                onChange={handleDateChange}
              />
            ) : null}

            <AppInput
              label="Estimated Claim Amount (INR) *"
              value={estimatedAmountText}
              onChangeText={handleAmountChange}
              placeholder="e.g. 15000"
              keyboardType="numeric"
              error={fieldErrors.estimatedAmount}
              leftIcon={<IndianRupee size={17} color={COLORS.textMuted} />}
            />

            <AppInput
              label="Incident Description *"
              value={description}
              onChangeText={handleDescriptionChange}
              placeholder="Describe what happened, location, hospital/vendor details..."
              multiline
              helperRight={descriptionCounter}
              error={fieldErrors.description}
            />
          </View>

          <View style={styles.sectionCard}>
            <AttachmentPickerSection
              attachments={documents}
              onChangeAttachments={handleDocumentsChange}
              onPreviewAttachment={setPreviewAttachment}
              validationError={fieldErrors.documents}
            />
          </View>
        </ScrollView>

        <View style={styles.footerBar}>
          <AppButton
            title="Submit Claim"
            onPress={handleSubmitClaim}
            loading={submitting}
            leftIcon={<Send size={17} color={COLORS.textInverse} />}
          />
        </View>
      </KeyboardAvoidingView>

      <AttachmentPreviewModal
        attachment={previewAttachment}
        onClose={handleClosePreview}
      />
    </SafeAreaView>
  );
};
