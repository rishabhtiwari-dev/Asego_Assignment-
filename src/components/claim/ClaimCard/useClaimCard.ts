import { useCallback, useMemo, useState } from 'react';
import type { Claim, ClaimAttachment } from '../../../types';
import {
  formatCurrencyINR,
  formatDisplayDate,
  formatFileSize,
  getFileExtensionLabel,
} from '../../../utils';

export interface ClaimDocumentItem {
  attachment: ClaimAttachment;
  extension: string;
  formattedSize: string;
  showImageThumbnail: boolean;
  onPress: () => void;
}

export const useClaimCard = (
  claim: Claim,
  defaultExpanded = false,
  onSimulateNextStage?: (
    claimId: string,
    decisionOutcome?: 'Approved' | 'Rejected',
  ) => void,
  onPreviewAttachment?: (attachment: ClaimAttachment) => void,
) => {
  const [expanded, setExpanded] = useState(defaultExpanded);

  const toggleExpanded = useCallback(() => {
    setExpanded(prev => !prev);
  }, []);

  const formattedIncidentDate = useMemo(
    () => formatDisplayDate(claim.incidentDate),
    [claim.incidentDate],
  );

  const formattedEstimatedAmount = useMemo(
    () => formatCurrencyINR(claim.estimatedAmount),
    [claim.estimatedAmount],
  );

  const formattedApprovedAmount = useMemo(
    () =>
      claim.approvedAmount !== undefined
        ? formatCurrencyINR(claim.approvedAmount)
        : null,
    [claim.approvedAmount],
  );

  const canSimulateReview = claim.status === 'Submitted';
  const canSimulateDecision = claim.status === 'Under review';
  const showSimulator =
    Boolean(onSimulateNextStage) && (canSimulateReview || canSimulateDecision);

  const amountLabel = formattedApprovedAmount
    ? 'Approved Payout'
    : 'Claimed Amount';
  const amountValue = formattedApprovedAmount ?? formattedEstimatedAmount;

  const documentCount = claim.documents.length;
  const attachmentCountLabel = `${documentCount} file${
    documentCount === 1 ? '' : 's'
  }`;
  const expandLabel = expanded ? 'Hide details' : 'View details';

  const documentItems = useMemo<ClaimDocumentItem[]>(
    () =>
      claim.documents.map(attachment => ({
        attachment,
        extension: getFileExtensionLabel(attachment.name, attachment.mimeType),
        formattedSize: formatFileSize(attachment.size),
        showImageThumbnail: attachment.isImage && Boolean(attachment.uri),
        onPress: () => onPreviewAttachment?.(attachment),
      })),
    [claim.documents, onPreviewAttachment],
  );

  const handleAdvanceToReview = useCallback(() => {
    onSimulateNextStage?.(claim.id);
  }, [claim.id, onSimulateNextStage]);

  const handleApproveClaim = useCallback(() => {
    onSimulateNextStage?.(claim.id, 'Approved');
  }, [claim.id, onSimulateNextStage]);

  const handleRejectClaim = useCallback(() => {
    onSimulateNextStage?.(claim.id, 'Rejected');
  }, [claim.id, onSimulateNextStage]);

  return {
    expanded,
    policySubtitle: `${claim.planName} • ${claim.policyNumber}`,
    docsLabel: `Attached Evidence (${documentCount})`,
    toggleExpanded,
    formattedIncidentDate,
    amountLabel,
    amountValue,
    documentCount,
    attachmentCountLabel,
    expandLabel,
    documentItems,
    canSimulateReview,
    canSimulateDecision,
    showSimulator,
    handleAdvanceToReview,
    handleApproveClaim,
    handleRejectClaim,
  };
};
