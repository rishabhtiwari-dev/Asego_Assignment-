import { useCallback, useMemo, useState } from 'react';
import { Alert, Platform } from 'react-native';
import {
  DateTimePickerAndroid,
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { CLAIM_LIMITS, CLAIM_TYPES } from '../../constants';
import { useApp } from '../../store';
import type {
  ClaimAttachment,
  RootStackParamList,
  SelectableOption,
} from '../../types';
import {
  ClaimValidationErrors,
  formatDisplayDate,
  KEYBOARD_AVOIDING_BEHAVIOR,
  toIsoDateOnly,
  validateClaimForm,
} from '../../utils';

type RaiseClaimRouteProp = RouteProp<RootStackParamList, 'RaiseClaim'>;
type RaiseClaimNavProp = NativeStackNavigationProp<RootStackParamList>;

export interface PolicyChoiceItem extends SelectableOption {
  policyNumber: string;
}

export const useRaiseClaimScreen = () => {
  const route = useRoute<RaiseClaimRouteProp>();
  const navigation = useNavigation<RaiseClaimNavProp>();
  const { policies, createClaim } = useApp();

  const activePolicies = useMemo(
    () => policies.filter(item => item.status === 'Active'),
    [policies],
  );

  const initialPolicyId = useMemo(() => {
    const requestedId = route.params?.policyId;
    if (requestedId && activePolicies.some(p => p.id === requestedId)) {
      return requestedId;
    }
    return activePolicies[0]?.id ?? '';
  }, [activePolicies, route.params?.policyId]);

  const [selectedPolicyId, setSelectedPolicyId] = useState(initialPolicyId);
  const [claimType, setClaimType] = useState<string>(CLAIM_TYPES[0]);
  const [incidentDate, setIncidentDate] = useState<Date>(new Date());
  const [showIosPicker, setShowIosPicker] = useState(false);
  const [estimatedAmountText, setEstimatedAmountText] = useState('');
  const [description, setDescription] = useState('');
  const [documents, setDocuments] = useState<ClaimAttachment[]>([]);
  const [fieldErrors, setFieldErrors] = useState<ClaimValidationErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [previewAttachment, setPreviewAttachment] =
    useState<ClaimAttachment | null>(null);

  const selectedPolicy = useMemo(
    () => activePolicies.find(p => p.id === selectedPolicyId) ?? null,
    [activePolicies, selectedPolicyId],
  );

  const incidentDateIso = useMemo(
    () => toIsoDateOnly(incidentDate),
    [incidentDate],
  );

  const formattedIncidentDate = useMemo(
    () => formatDisplayDate(incidentDateIso),
    [incidentDateIso],
  );

  const maxIncidentDate = useMemo(() => new Date(), []);
  const isIosPickerVisible = Platform.OS === 'ios' && showIosPicker;
  const descriptionCounter = `${description.length}/${CLAIM_LIMITS.maxDescriptionLength}`;

  const handleClosePreview = useCallback(() => {
    setPreviewAttachment(null);
  }, []);

  const handleSelectPolicy = useCallback((policyId: string) => {
    setSelectedPolicyId(policyId);
    setFieldErrors(prev => ({ ...prev, policyId: undefined }));
  }, []);

  const handleSelectClaimType = useCallback((nextType: string) => {
    setClaimType(nextType);
    setFieldErrors(prev => ({ ...prev, claimType: undefined }));
  }, []);

  const handleDateChange = useCallback(
    (_event: DateTimePickerEvent, selected?: Date) => {
      if (Platform.OS === 'ios') {
        setShowIosPicker(false);
      }
      if (selected) {
        setIncidentDate(selected);
        setFieldErrors(prev => ({ ...prev, incidentDate: undefined }));
      }
    },
    [],
  );

  const handleOpenDatePicker = useCallback(() => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: incidentDate,
        mode: 'date',
        maximumDate: maxIncidentDate,
        onChange: handleDateChange,
      });
      return;
    }
    setShowIosPicker(prev => !prev);
  }, [handleDateChange, incidentDate, maxIncidentDate]);

  const handleAmountChange = useCallback((value: string) => {
    const cleaned = value.replace(/[^0-9.]/g, '');
    setEstimatedAmountText(cleaned);
    setFieldErrors(prev => ({ ...prev, estimatedAmount: undefined }));
  }, []);

  const handleDescriptionChange = useCallback((value: string) => {
    setDescription(value.slice(0, CLAIM_LIMITS.maxDescriptionLength));
    setFieldErrors(prev => ({ ...prev, description: undefined }));
  }, []);

  const handleDocumentsChange = useCallback((next: ClaimAttachment[]) => {
    setDocuments(next);
    setFieldErrors(prev => ({ ...prev, documents: undefined }));
  }, []);

  const handleSubmitClaim = useCallback(async () => {
    const errors = validateClaimForm({
      policyId: selectedPolicyId,
      claimType,
      incidentDate: incidentDateIso,
      estimatedAmountText,
      description,
      documents,
    });

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    if (!selectedPolicy) {
      setFieldErrors({ policyId: 'Please select an active policy.' });
      return;
    }

    setSubmitting(true);
    setSubmitError(null);
    try {
      const createdClaim = await createClaim({
        policyId: selectedPolicy.id,
        policyNumber: selectedPolicy.policyNumber,
        planName: selectedPolicy.planName,
        claimType,
        incidentDate: incidentDateIso,
        estimatedAmount: Number(estimatedAmountText),
        description,
        documents,
      });

      Alert.alert(
        'Claim Submitted',
        `Claim ${createdClaim.claimNumber} has been logged under ${selectedPolicy.policyNumber} and is now Submitted.`,
        [
          {
            text: 'Track Claim',
            onPress: () => {
              navigation.navigate('MainTabs', { screen: 'ClaimsTab' });
            },
          },
        ],
        { cancelable: false },
      );
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Failed to submit claim. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  }, [
    claimType,
    createClaim,
    description,
    documents,
    estimatedAmountText,
    incidentDateIso,
    navigation,
    selectedPolicy,
    selectedPolicyId,
  ]);

  const policyOptions = useMemo<PolicyChoiceItem[]>(
    () =>
      activePolicies.map(item => ({
        key: item.id,
        label: item.planName,
        policyNumber: item.policyNumber,
        isSelected: item.id === selectedPolicyId,
        onPress: () => handleSelectPolicy(item.id),
      })),
    [activePolicies, handleSelectPolicy, selectedPolicyId],
  );

  const claimTypeOptions = useMemo<SelectableOption[]>(
    () =>
      CLAIM_TYPES.map(option => ({
        key: option,
        label: option,
        isSelected: option === claimType,
        onPress: () => handleSelectClaimType(option),
      })),
    [claimType, handleSelectClaimType],
  );

  return {
    hasNoActivePolicies: activePolicies.length === 0,
    keyboardBehavior: KEYBOARD_AVOIDING_BEHAVIOR,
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
  };
};
