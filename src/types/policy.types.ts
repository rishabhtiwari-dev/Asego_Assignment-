export type PolicyStatus = 'Active' | 'Expired' | 'Cancelled';

export type PolicyFilterStatus = 'All' | PolicyStatus;

export type PolicyCategory = 'Travel' | 'Health' | 'Gadget' | 'Motor';

export interface Policy {
  id: string;
  policyNumber: string;
  planName: string;
  insurerName: string;
  category: PolicyCategory;
  status: PolicyStatus;
  coverageAmount: number;
  premiumAmount: number;
  billingFrequency: string;
  startDate: string;
  expiryDate: string;
  holderName: string;
  nomineeName: string;
  subjectSummary: string;
  tpaHelpline: string;
  deductible: number;
  cancellationReason?: string;
  benefits: string[];
}
