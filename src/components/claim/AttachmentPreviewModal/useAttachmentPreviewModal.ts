import { useMemo } from 'react';
import type { ClaimAttachment } from '../../../types';
import { formatFileSize, getFileExtensionLabel } from '../../../utils';

export const useAttachmentPreviewModal = (
  attachment: ClaimAttachment | null,
) => {
  const details = useMemo(() => {
    if (!attachment) {
      return null;
    }
    return {
      name: attachment.name,
      formattedSize: formatFileSize(attachment.size),
      extension: getFileExtensionLabel(attachment.name, attachment.mimeType),
      mimeType: attachment.mimeType,
      canRenderImage: attachment.isImage && Boolean(attachment.uri),
      uri: attachment.uri,
    };
  }, [attachment]);

  return {
    isVisible: Boolean(details),
    details,
  };
};
