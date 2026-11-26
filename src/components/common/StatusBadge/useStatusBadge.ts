import { useMemo } from 'react';
import { BadgeStatus, getStatusBadgeStyle } from './StatusBadge.logic';

export const useStatusBadge = (status: BadgeStatus, labelOverride?: string) => {
  const colors = useMemo(() => getStatusBadgeStyle(status), [status]);

  return {
    colors,
    label: labelOverride ?? status,
  };
};
