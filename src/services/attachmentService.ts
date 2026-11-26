import { PermissionsAndroid, Platform } from 'react-native';
import {
  errorCodes,
  isErrorWithCode,
  pick,
  types,
} from '@react-native-documents/picker';
import {
  Asset,
  launchCamera,
  launchImageLibrary,
} from 'react-native-image-picker';
import type { ClaimAttachment } from '../types';

const IMAGE_EXTENSION_REGEX = /\.(jpg|jpeg|png|webp|gif|heic|bmp)$/i;

const isImageFile = (
  mimeType?: string | null,
  fileName?: string | null,
): boolean => {
  if (mimeType && mimeType.toLowerCase().startsWith('image/')) {
    return true;
  }
  if (fileName && IMAGE_EXTENSION_REGEX.test(fileName)) {
    return true;
  }
  return false;
};

const mapImageAssetToAttachment = (
  asset: Asset,
  index: number,
): ClaimAttachment | null => {
  if (!asset.uri) {
    return null;
  }
  const fallbackName = `Claim_Photo_${Date.now()}_${index + 1}.jpg`;
  const name = asset.fileName?.trim() || fallbackName;
  const mimeType = asset.type || 'image/jpeg';

  return {
    id: `att-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    size: asset.fileSize ?? 0,
    mimeType,
    uri: asset.uri,
    isImage: true,
  };
};

const requestCameraPermissionIfNeeded = async (): Promise<boolean> => {
  if (Platform.OS !== 'android') {
    return true;
  }
  const granted = await PermissionsAndroid.request(
    PermissionsAndroid.PERMISSIONS.CAMERA,
    {
      title: 'Camera Permission',
      message: 'PolicyPocket needs camera access to capture claim documents.',
      buttonPositive: 'Allow',
      buttonNegative: 'Cancel',
    },
  );
  return granted === PermissionsAndroid.RESULTS.GRANTED;
};

export const attachmentService = {
  async pickFromGallery(remainingSlots: number): Promise<ClaimAttachment[]> {
    if (remainingSlots <= 0) {
      return [];
    }

    const result = await launchImageLibrary({
      mediaType: 'photo',
      selectionLimit: remainingSlots,
      quality: 0.8,
      includeExtra: true,
    });

    if (result.didCancel) {
      return [];
    }
    if (result.errorCode) {
      throw new Error(result.errorMessage || 'Unable to open photo library.');
    }

    return (result.assets ?? [])
      .map((asset, idx) => mapImageAssetToAttachment(asset, idx))
      .filter((item): item is ClaimAttachment => item !== null)
      .slice(0, remainingSlots);
  },

  async capturePhoto(): Promise<ClaimAttachment[]> {
    const hasPermission = await requestCameraPermissionIfNeeded();
    if (!hasPermission) {
      throw new Error('Camera permission was denied.');
    }

    const result = await launchCamera({
      mediaType: 'photo',
      quality: 0.8,
      saveToPhotos: false,
      includeExtra: true,
    });

    if (result.didCancel) {
      return [];
    }
    if (result.errorCode) {
      throw new Error(result.errorMessage || 'Unable to launch camera.');
    }

    return (result.assets ?? [])
      .map((asset, idx) => mapImageAssetToAttachment(asset, idx))
      .filter((item): item is ClaimAttachment => item !== null)
      .slice(0, 1);
  },

  async pickDocuments(remainingSlots: number): Promise<ClaimAttachment[]> {
    if (remainingSlots <= 0) {
      return [];
    }

    try {
      const pickedFiles = await pick({
        type: [types.pdf, types.images, types.doc, types.docx],
        allowMultiSelection: remainingSlots > 1,
        mode: 'import',
      });

      return pickedFiles.slice(0, remainingSlots).map((file, index) => {
        const name = file.name?.trim() || `Document_${index + 1}.pdf`;
        const mimeType =
          file.type || file.nativeType || 'application/octet-stream';
        return {
          id: `doc-${Date.now()}-${index}-${Math.random()
            .toString(36)
            .slice(2, 7)}`,
          name,
          size: file.size ?? 0,
          mimeType,
          uri: file.uri,
          isImage: isImageFile(mimeType, name),
        };
      });
    } catch (error) {
      if (
        isErrorWithCode(error) &&
        error.code === errorCodes.OPERATION_CANCELED
      ) {
        return [];
      }
      if (error instanceof Error) {
        throw new Error(error.message || 'Failed to pick document.');
      }
      throw new Error('Failed to pick document.');
    }
  },
};
