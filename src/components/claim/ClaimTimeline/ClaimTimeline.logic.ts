import { COLORS } from '../../../theme';
import type { ClaimTimelineStep, TimelineStepState } from '../../../types';
import { formatDisplayDateTime } from '../../../utils';

export interface TimelineVisual {
  circleBg: string;
  circleBorder: string;
  iconColor: string;
  lineColor: string;
  titleColor: string;
  iconType: 'check' | 'clock' | 'x' | 'dot';
  formattedTime: string;
}

export const getTimelineStepVisual = (
  step: ClaimTimelineStep,
): TimelineVisual => {
  const state: TimelineStepState = step.state;
  const formattedTime = step.timestamp
    ? formatDisplayDateTime(step.timestamp)
    : 'Pending';

  if (state === 'rejected') {
    return {
      circleBg: COLORS.dangerBg,
      circleBorder: COLORS.dangerText,
      iconColor: COLORS.dangerText,
      lineColor: COLORS.dangerBorder,
      titleColor: COLORS.dangerText,
      iconType: 'x',
      formattedTime,
    };
  }

  if (state === 'completed') {
    return {
      circleBg: COLORS.successBg,
      circleBorder: COLORS.successText,
      iconColor: COLORS.successText,
      lineColor: COLORS.successBorder,
      titleColor: COLORS.textPrimary,
      iconType: 'check',
      formattedTime,
    };
  }

  if (state === 'current') {
    return {
      circleBg: COLORS.infoBg,
      circleBorder: COLORS.infoText,
      iconColor: COLORS.infoText,
      lineColor: COLORS.border,
      titleColor: COLORS.infoText,
      iconType: 'clock',
      formattedTime,
    };
  }

  return {
    circleBg: COLORS.surfaceMuted,
    circleBorder: COLORS.borderStrong,
    iconColor: COLORS.textMuted,
    lineColor: COLORS.border,
    titleColor: COLORS.textMuted,
    iconType: 'dot',
    formattedTime,
  };
};

export interface TimelineItem {
  key: string;
  step: ClaimTimelineStep;
  visual: TimelineVisual;
  isLast: boolean;
}

export const buildTimelineItems = (
  steps: ClaimTimelineStep[],
): TimelineItem[] =>
  steps.map((step, index) => ({
    key: `${step.stage}-${index}`,
    step,
    visual: getTimelineStepVisual(step),
    isLast: index === steps.length - 1,
  }));
