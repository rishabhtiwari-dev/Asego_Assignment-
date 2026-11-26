import React from 'react';
import { ActivityIndicator, Image, Pressable, Text, View } from 'react-native';
import {
  Camera,
  FileText,
  ImagePlus,
  Trash2,
  Upload,
} from 'lucide-react-native';
import { COLORS } from '../../../theme';
import type { ClaimAttachment } from '../../../types';
import { styles } from './AttachmentPickerSection.styles';
import { useAttachmentPickerSection } from './useAttachmentPickerSection';

export interface AttachmentPickerSectionProps {
  attachments: ClaimAttachment[];
  onChangeAttachments: (next: ClaimAttachment[]) => void;
  onPreviewAttachment?: (attachment: ClaimAttachment) => void;
  validationError?: string;
}

export const AttachmentPickerSection: React.FC<
  AttachmentPickerSectionProps
> = ({
  attachments,
  onChangeAttachments,
  onPreviewAttachment,
  validationError,
}) => {
  const {
    pickerBusy,
    isPickerDisabled,
    displayedError,
    counterLabel,
    hintLabel,
    attachmentItems,
    hasAttachments,
    handlePickGallery,
    handleCaptureCamera,
    handlePickDocument,
  } = useAttachmentPickerSection(
    attachments,
    onChangeAttachments,
    validationError,
    onPreviewAttachment,
  );

  const tileStyle = [
    styles.pickerTile,
    isPickerDisabled && styles.pickerTileDisabled,
  ];

  return (
    <View style={styles.wrapper}>
      <View style={styles.headerRow}>
        <Text style={styles.label}>Supporting Documents *</Text>
        <View style={styles.counterPill}>
          <Text style={styles.counterText}>{counterLabel}</Text>
        </View>
      </View>

      <Text style={styles.hintText}>{hintLabel}</Text>

      <View style={styles.actionsRow}>
        <Pressable
          disabled={isPickerDisabled}
          onPress={handlePickGallery}
          style={tileStyle}
        >
          {pickerBusy ? (
            <ActivityIndicator size="small" color={COLORS.teal700} />
          ) : (
            <ImagePlus size={20} color={COLORS.teal700} />
          )}
          <Text style={styles.pickerTileText}>Gallery</Text>
        </Pressable>

        <Pressable
          disabled={isPickerDisabled}
          onPress={handleCaptureCamera}
          style={tileStyle}
        >
          <Camera size={20} color={COLORS.teal700} />
          <Text style={styles.pickerTileText}>Camera</Text>
        </Pressable>

        <Pressable
          disabled={isPickerDisabled}
          onPress={handlePickDocument}
          style={tileStyle}
        >
          <Upload size={20} color={COLORS.teal700} />
          <Text style={styles.pickerTileText}>Document</Text>
        </Pressable>
      </View>

      {hasAttachments ? (
        <View style={styles.listContainer}>
          {attachmentItems.map(item => (
            <Pressable
              key={item.attachment.id}
              onPress={item.onPress}
              style={styles.attachmentCard}
            >
              {item.showImageThumbnail ? (
                <Image
                  source={{ uri: item.attachment.uri }}
                  style={styles.thumbnailImage}
                  resizeMode="cover"
                />
              ) : (
                <View style={styles.thumbnailDocBox}>
                  <FileText size={18} color={COLORS.textInverse} />
                  <Text style={styles.thumbnailDocExt}>{item.extension}</Text>
                </View>
              )}

              <View style={styles.fileDetails}>
                <Text style={styles.fileName} numberOfLines={1}>
                  {item.attachment.name}
                </Text>
                <View style={styles.fileMetaRow}>
                  <Text style={styles.fileSize}>{item.formattedSize}</Text>
                  <View style={styles.fileTypePill}>
                    <Text style={styles.fileTypeText}>{item.extension}</Text>
                  </View>
                </View>
              </View>

              <Pressable
                onPress={item.onRemove}
                hitSlop={8}
                style={styles.removeBtn}
              >
                <Trash2 size={16} color={COLORS.dangerText} />
              </Pressable>
            </Pressable>
          ))}
        </View>
      ) : null}

      {displayedError ? (
        <Text style={styles.errorText}>{displayedError}</Text>
      ) : null}
    </View>
  );
};
