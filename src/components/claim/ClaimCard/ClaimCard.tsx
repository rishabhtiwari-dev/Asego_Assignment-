import React from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import {
  ChevronDown,
  ChevronUp,
  Image as ImageIcon,
  Paperclip,
} from 'lucide-react-native';
import { COLORS } from '../../../theme';
import type { Claim, ClaimAttachment } from '../../../types';
import { AppButton } from '../../common/AppButton/AppButton';
import { StatusBadge } from '../../common/StatusBadge/StatusBadge';
import { ClaimTimeline } from '../ClaimTimeline/ClaimTimeline';
import { styles } from './ClaimCard.styles';
import { useClaimCard } from './useClaimCard';

export interface ClaimCardProps {
  claim: Claim;
  defaultExpanded?: boolean;
  onSimulateNextStage?: (
    claimId: string,
    decisionOutcome?: 'Approved' | 'Rejected',
  ) => void;
  onPreviewAttachment?: (attachment: ClaimAttachment) => void;
}

export const ClaimCard: React.FC<ClaimCardProps> = ({
  claim,
  defaultExpanded = false,
  onSimulateNextStage,
  onPreviewAttachment,
}) => {
  const {
    expanded,
    policySubtitle,
    docsLabel,
    toggleExpanded,
    formattedIncidentDate,
    amountLabel,
    amountValue,
    attachmentCountLabel,
    expandLabel,
    documentItems,
    canSimulateReview,
    canSimulateDecision,
    showSimulator,
    handleAdvanceToReview,
    handleApproveClaim,
    handleRejectClaim,
  } = useClaimCard(
    claim,
    defaultExpanded,
    onSimulateNextStage,
    onPreviewAttachment,
  );

  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.claimNumberPill}>
          <Text style={styles.claimNumberText}>{claim.claimNumber}</Text>
        </View>
        <StatusBadge status={claim.status} />
      </View>

      <Text style={styles.claimType}>{claim.claimType}</Text>
      <Text style={styles.policySubtitle} numberOfLines={1}>
        {policySubtitle}
      </Text>

      <View style={styles.summaryStrip}>
        <View style={styles.summaryCell}>
          <Text style={styles.summaryLabel}>Incident Date</Text>
          <Text style={styles.summaryValue}>{formattedIncidentDate}</Text>
        </View>
        <View style={styles.summaryCell}>
          <Text style={styles.summaryLabel}>{amountLabel}</Text>
          <Text style={styles.summaryValue}>{amountValue}</Text>
        </View>
        <View style={styles.summaryCell}>
          <Text style={styles.summaryLabel}>Attachments</Text>
          <Text style={styles.summaryValue}>{attachmentCountLabel}</Text>
        </View>
      </View>

      <Pressable onPress={toggleExpanded} style={styles.timelineHeaderRow}>
        <Text style={styles.timelineHeaderText}>Status Timeline</Text>
        <View style={styles.expandRow}>
          <Text style={styles.expandText}>{expandLabel}</Text>
          {expanded ? (
            <ChevronUp size={15} color={COLORS.textSecondary} />
          ) : (
            <ChevronDown size={15} color={COLORS.textSecondary} />
          )}
        </View>
      </Pressable>

      <ClaimTimeline steps={claim.timeline} />

      {expanded ? (
        <View>
          <Text style={styles.descriptionText}>{claim.description}</Text>

          <Text style={styles.docsLabel}>{docsLabel}</Text>
          <View style={styles.docsList}>
            {documentItems.map(item => (
              <Pressable
                key={item.attachment.id}
                onPress={item.onPress}
                style={styles.docChip}
              >
                {item.showImageThumbnail ? (
                  <Image
                    source={{ uri: item.attachment.uri }}
                    style={styles.docThumbImage}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={styles.docThumbIconBox}>
                    {item.attachment.isImage ? (
                      <ImageIcon size={16} color={COLORS.teal700} />
                    ) : (
                      <Text style={styles.docThumbExtText}>
                        {item.extension}
                      </Text>
                    )}
                  </View>
                )}

                <View style={styles.docMeta}>
                  <Text style={styles.docName} numberOfLines={1}>
                    {item.attachment.name}
                  </Text>
                  <Text style={styles.docSize}>{item.formattedSize}</Text>
                </View>
                <Paperclip size={14} color={COLORS.textMuted} />
              </Pressable>
            ))}
          </View>

          {showSimulator ? (
            <View style={styles.simulatorBox}>
              <Text style={styles.simulatorTitle}>Demo Workflow Simulator</Text>
              <View style={styles.simulatorActions}>
                {canSimulateReview ? (
                  <AppButton
                    title="Move to Under Review"
                    onPress={handleAdvanceToReview}
                    variant="outline"
                    compact
                    style={styles.simulatorButton}
                  />
                ) : null}
                {canSimulateDecision ? (
                  <>
                    <AppButton
                      title="Simulate Approve"
                      onPress={handleApproveClaim}
                      variant="primary"
                      compact
                      style={styles.simulatorButton}
                    />
                    <AppButton
                      title="Simulate Reject"
                      onPress={handleRejectClaim}
                      variant="danger"
                      compact
                      style={styles.simulatorButton}
                    />
                  </>
                ) : null}
              </View>
            </View>
          ) : null}
        </View>
      ) : null}
    </View>
  );
};
