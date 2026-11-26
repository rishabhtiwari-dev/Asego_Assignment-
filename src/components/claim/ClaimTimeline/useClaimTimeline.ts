import { useMemo } from 'react';
import type { ClaimTimelineStep } from '../../../types';
import { buildTimelineItems } from './ClaimTimeline.logic';

export const useClaimTimeline = (steps: ClaimTimelineStep[]) => {
  const items = useMemo(() => buildTimelineItems(steps), [steps]);

  return { items };
};
