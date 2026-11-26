import type { ClaimFilterStatus } from '../types';

export const CLAIM_LIMITS = {
  minAttachments: 1,
  maxAttachments: 3,
  minDescriptionLength: 15,
  maxDescriptionLength: 500,
} as const;

export const CLAIM_TYPES: string[] = [
  'Hospitalization / Medical',
  'Accidental Damage',
  'Baggage Delay / Loss',
  'Trip Cancellation',
  'Theft / Burglary',
  'Cashless Repair',
  'Outpatient / Diagnostics',
];

export const CLAIM_FILTER_OPTIONS: ClaimFilterStatus[] = [
  'All',
  'Submitted',
  'Under review',
  'Approved',
  'Rejected',
];
