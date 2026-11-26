import { useCallback, useMemo, useState } from 'react';
import { CLAIM_LIMITS } from '../../../constants';
import { attachmentService } from '../../../services';
import type { ClaimAttachment } from '../../../types';
import { formatFileSize, getFileExtensionLabel } from '../../../utils';

export interface AttachmentListItem {
  attachment: ClaimAttachment;
  extension: string;
  formattedSize: string;
  showImageThumbnail: boolean;
  onPress: () => void;
  onRemove: () => void;
}

export const useAttachmentPickerSection = (
  attachments: ClaimAttachment[],
  onChangeAttachments: (next: ClaimAttachment[]) => void,
  validationError?: string,
  onPreviewAttachment?: (attachment: ClaimAttachment) => void,
) => {
  const [pickerBusy, setPickerBusy] = useState(false);
  const [pickerError, setPickerError] = useState<string | null>(null);

  const remainingSlots = CLAIM_LIMITS.maxAttachments - attachments.length;
  const isAtLimit = remainingSlots <= 0;
  const isPickerDisabled = isAtLimit || pickerBusy;
  const displayedError = pickerError ?? validationError;
  const counterLabel = `${attachments.length} / ${CLAIM_LIMITS.maxAttachments} attached`;
  const hintLabel = `Attach ${CLAIM_LIMITS.minAttachments}–${CLAIM_LIMITS.maxAttachments} bills, prescriptions, or incident photos (PDF, DOC, JPG, PNG).`;

  const appendAttachments = useCallback(
    (incoming: ClaimAttachment[]) => {
      if (incoming.length === 0) {
        return;
      }
      const next = [...attachments, ...incoming].slice(
        0,
        CLAIM_LIMITS.maxAttachments,
      );
      onChangeAttachments(next);
    },
    [attachments, onChangeAttachments],
  );

  const handlePickGallery = useCallback(async () => {
    if (isAtLimit || pickerBusy) {
      return;
    }
    setPickerBusy(true);
    setPickerError(null);
    try {
      const picked = await attachmentService.pickFromGallery(remainingSlots);
      appendAttachments(picked);
    } catch (error) {
      setPickerError(
        error instanceof Error ? error.message : 'Unable to select photo.',
      );
    } finally {
      setPickerBusy(false);
    }
  }, [appendAttachments, isAtLimit, pickerBusy, remainingSlots]);

  const handleCaptureCamera = useCallback(async () => {
    if (isAtLimit || pickerBusy) {
      return;
    }
    setPickerBusy(true);
    setPickerError(null);
    try {
      const captured = await attachmentService.capturePhoto();
      appendAttachments(captured);
    } catch (error) {
      setPickerError(
        error instanceof Error ? error.message : 'Unable to capture photo.',
      );
    } finally {
      setPickerBusy(false);
    }
  }, [appendAttachments, isAtLimit, pickerBusy]);

  const handlePickDocument = useCallback(async () => {
    if (isAtLimit || pickerBusy) {
      return;
    }
    setPickerBusy(true);
    setPickerError(null);
    try {
      const picked = await attachmentService.pickDocuments(remainingSlots);
      appendAttachments(picked);
    } catch (error) {
      setPickerError(
        error instanceof Error ? error.message : 'Unable to select document.',
      );
    } finally {
      setPickerBusy(false);
    }
  }, [appendAttachments, isAtLimit, pickerBusy, remainingSlots]);

  const handleRemoveAttachment = useCallback(
    (attachmentId: string) => {
      setPickerError(null);
      onChangeAttachments(attachments.filter(item => item.id !== attachmentId));
    },
    [attachments, onChangeAttachments],
  );

  const attachmentItems = useMemo<AttachmentListItem[]>(
    () =>
      attachments.map(attachment => ({
        attachment,
        extension: getFileExtensionLabel(attachment.name, attachment.mimeType),
        formattedSize: formatFileSize(attachment.size),
        showImageThumbnail: attachment.isImage && Boolean(attachment.uri),
        onPress: () => onPreviewAttachment?.(attachment),
        onRemove: () => handleRemoveAttachment(attachment.id),
      })),
    [attachments, handleRemoveAttachment, onPreviewAttachment],
  );

  return {
    hasAttachments: attachmentItems.length > 0,
    pickerBusy,
    pickerError,
    remainingSlots,
    isAtLimit,
    isPickerDisabled,
    displayedError,
    counterLabel,
    hintLabel,
    attachmentItems,
    handlePickGallery,
    handleCaptureCamera,
    handlePickDocument,
    handleRemoveAttachment,
  };
};
