import React from 'react';
import { Text, TextInput, TextInputProps, View } from 'react-native';
import { COLORS } from '../../../theme';
import { styles } from './AppInput.styles';
import { useAppInput } from './useAppInput';

export interface AppInputProps extends TextInputProps {
  label: string;
  error?: string;
  helperRight?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
}

export const AppInput: React.FC<AppInputProps> = ({
  label,
  error,
  helperRight,
  leftIcon,
  rightElement,
  multiline,
  style,
  onFocus,
  onBlur,
  ...rest
}) => {
  const { borderColor, handleFocus, handleBlur } = useAppInput(
    error,
    onFocus,
    onBlur,
  );

  return (
    <View style={styles.wrapper}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>{label}</Text>
        {helperRight ? (
          <Text style={styles.helperRight}>{helperRight}</Text>
        ) : null}
      </View>

      <View
        style={[
          styles.inputContainer,
          multiline && styles.multilineContainer,
          { borderColor },
        ]}
      >
        {leftIcon}
        <TextInput
          placeholderTextColor={COLORS.textMuted}
          multiline={multiline}
          style={[styles.input, multiline && styles.multilineInput, style]}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...rest}
        />
        {rightElement}
      </View>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};
