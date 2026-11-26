import { useMemo } from 'react';
import { COLORS } from '../../../theme';

export type AppButtonVariant =
  | 'primary'
  | 'secondary'
  | 'outline'
  | 'danger'
  | 'ghost';

export const useAppButton = (
  variant: AppButtonVariant,
  disabled: boolean,
  loading: boolean,
) => {
  const isDisabled = disabled || loading;

  const palette = useMemo(() => {
    switch (variant) {
      case 'secondary':
        return {
          backgroundColor: COLORS.navy800,
          textColor: COLORS.textInverse,
          borderColor: COLORS.navy800,
        };
      case 'outline':
        return {
          backgroundColor: COLORS.surface,
          textColor: COLORS.teal700,
          borderColor: COLORS.teal600,
        };
      case 'danger':
        return {
          backgroundColor: COLORS.dangerBg,
          textColor: COLORS.dangerText,
          borderColor: COLORS.dangerBorder,
        };
      case 'ghost':
        return {
          backgroundColor: 'transparent',
          textColor: COLORS.teal700,
          borderColor: 'transparent',
        };
      case 'primary':
      default:
        return {
          backgroundColor: COLORS.teal600,
          textColor: COLORS.textInverse,
          borderColor: COLORS.teal600,
        };
    }
  }, [variant]);

  return {
    isDisabled,
    palette,
  };
};
