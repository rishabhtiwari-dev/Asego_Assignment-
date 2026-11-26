import type { PolicyCategory, PolicyFilterStatus } from '../types';

export const POLICY_FILTER_OPTIONS: PolicyFilterStatus[] = [
  'All',
  'Active',
  'Expired',
  'Cancelled',
];

export const POLICY_CATEGORY_LABELS: Record<PolicyCategory, string> = {
  Travel: 'Travel Protection',
  Health: 'Health & Medical',
  Gadget: 'Device & Lifestyle',
  Motor: 'Motor Shield',
};

export const EXPIRING_SOON_THRESHOLD_DAYS = 30;
