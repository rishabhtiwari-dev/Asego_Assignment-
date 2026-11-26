import { useCallback, useMemo, useState } from 'react';
import type { TextInputProps } from 'react-native';
import { COLORS } from '../../../theme';

type FocusHandler = TextInputProps['onFocus'];
type BlurHandler = TextInputProps['onBlur'];

export const useAppInput = (
  error?: string,
  onFocus?: FocusHandler,
  onBlur?: BlurHandler,
) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleFocus = useCallback<NonNullable<FocusHandler>>(
    event => {
      setIsFocused(true);
      onFocus?.(event);
    },
    [onFocus],
  );

  const handleBlur = useCallback<NonNullable<BlurHandler>>(
    event => {
      setIsFocused(false);
      onBlur?.(event);
    },
    [onBlur],
  );

  const borderColor = useMemo(() => {
    if (error) {
      return COLORS.dangerText;
    }
    if (isFocused) {
      return COLORS.teal600;
    }
    return COLORS.border;
  }, [error, isFocused]);

  return {
    isFocused,
    borderColor,
    handleFocus,
    handleBlur,
  };
};
