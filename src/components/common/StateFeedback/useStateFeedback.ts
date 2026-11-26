import { useMemo } from 'react';
import { COLORS } from '../../../theme';
import { StateFeedbackMode, getStateDefaults } from './StateFeedback.logic';

export const useStateFeedback = (
  mode: StateFeedbackMode,
  title?: string,
  message?: string,
  actionLabel?: string,
  onAction?: () => void,
) => {
  return useMemo(() => {
    const defaults = getStateDefaults(mode);
    const isError = mode === 'error';

    return {
      isLoading: mode === 'loading',
      isError,
      resolvedTitle: title ?? defaults.title,
      resolvedMessage: message ?? defaults.message,
      resolvedActionLabel: actionLabel ?? defaults.actionLabel,
      showAction: Boolean(onAction),
      actionVariant: isError ? ('primary' as const) : ('outline' as const),
      actionIconColor: isError ? COLORS.textInverse : COLORS.teal700,
    };
  }, [actionLabel, message, mode, onAction, title]);
};
