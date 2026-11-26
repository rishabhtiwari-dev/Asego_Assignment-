export type ClaimStatus =
  | 'Submitted'
  | 'Under review'
  | 'Approved'
  | 'Rejected';

export type ClaimFilterStatus = 'All' | ClaimStatus;

export type TimelineStepState =
  | 'completed'
  | 'current'
  | 'upcoming'
  | 'rejected';

export interface ClaimTimelineStep {
  stage: 'Submitted' | 'Under review' | 'Decision' | 'Approved' | 'Rejected';
  state: TimelineStepState;
  timestamp?: string;
  note: string;
}

export interface ClaimAttachment {
  id: string;
  name: string;
  size: number;
  mimeType: string;
  uri: string;
  isImage: boolean;
}

export interface Claim {
  id: string;
  claimNumber: string;
  policyId: string;
  policyNumber: string;
  planName: string;
  claimType: string;
  incidentDate: string;
  submittedAt: string;
  estimatedAmount: number;
  approvedAmount?: number;
  description: string;
  status: ClaimStatus;
  documents: ClaimAttachment[];
  timeline: ClaimTimelineStep[];
}

export interface RaiseClaimPayload {
  policyId: string;
  policyNumber: string;
  planName: string;
  claimType: string;
  incidentDate: string;
  estimatedAmount: number;
  description: string;
  documents: ClaimAttachment[];
}
