import React from 'react';
import { ActivityIndicator, Pressable, Text, ViewStyle } from 'react-native';
import { styles } from './AppButton.styles';
import { AppButtonVariant, useAppButton } from './useAppButton';

export interface AppButtonProps {
  title: string;
  onPress: () => void;
  variant?: AppButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  compact?: boolean;
  leftIcon?: React.ReactNode;
  style?: ViewStyle;
  testID?: string;
}

export const AppButton: React.FC<AppButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  compact = false,
  leftIcon,
  style,
  testID,
}) => {
  const { isDisabled, palette } = useAppButton(variant, disabled, loading);

  return (
    <Pressable
      testID={testID}
      disabled={isDisabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        compact && styles.compact,
        {
          backgroundColor: palette.backgroundColor,
          borderColor: palette.borderColor,
        },
        isDisabled && styles.disabled,
        pressed && !isDisabled && styles.pressed,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={palette.textColor} />
      ) : (
        leftIcon
      )}
      <Text
        style={[
          styles.label,
          compact && styles.compactLabel,
          { color: palette.textColor },
        ]}
      >
        {title}
      </Text>
    </Pressable>
  );
};
