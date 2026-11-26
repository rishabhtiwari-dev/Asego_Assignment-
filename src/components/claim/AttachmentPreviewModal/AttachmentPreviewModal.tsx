import React from 'react';
import { Image, Modal, Pressable, Text, View } from 'react-native';
import { FileText, X } from 'lucide-react-native';
import { COLORS } from '../../../theme';
import type { ClaimAttachment } from '../../../types';
import { styles } from './AttachmentPreviewModal.styles';
import { useAttachmentPreviewModal } from './useAttachmentPreviewModal';

export interface AttachmentPreviewModalProps {
  attachment: ClaimAttachment | null;
  onClose: () => void;
}

export const AttachmentPreviewModal: React.FC<AttachmentPreviewModalProps> = ({
  attachment,
  onClose,
}) => {
  const { isVisible, details } = useAttachmentPreviewModal(attachment);

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.backdrop}>
        {details ? (
          <View style={styles.card}>
            <View style={styles.header}>
              <Text style={styles.title} numberOfLines={1}>
                {details.name}
              </Text>
              <Pressable onPress={onClose} style={styles.closeBtn}>
                <X size={20} color={COLORS.textSecondary} />
              </Pressable>
            </View>

            {details.canRenderImage ? (
              <Image
                source={{ uri: details.uri }}
                style={styles.imageFrame}
                resizeMode="contain"
              />
            ) : (
              <View style={styles.docPlaceholder}>
                <FileText size={40} color={COLORS.navy800} />
                <View style={styles.docExtBadge}>
                  <Text style={styles.docExtText}>{details.extension}</Text>
                </View>
                <Text style={styles.docCaption}>
                  Attached document stored with your claim packet (
                  {details.mimeType}).
                </Text>
              </View>
            )}

            <View style={styles.metaRow}>
              <View>
                <Text style={styles.metaLabel}>File Size</Text>
                <Text style={styles.metaValue}>{details.formattedSize}</Text>
              </View>
              <View>
                <Text style={styles.metaLabel}>Format</Text>
                <Text style={styles.metaValue}>{details.extension}</Text>
              </View>
            </View>
          </View>
        ) : null}
      </View>
    </Modal>
  );
};
