import mockDb from '../../mock-api/db.json';
import type {
  ApiSettings,
  Claim,
  ClaimTimelineStep,
  RaiseClaimPayload,
} from '../types';
import { fetchJsonWithTimeout, simulateDelay } from './apiClient';

const buildInitialTimeline = (
  submittedAt: string,
  documentCount: number,
): ClaimTimelineStep[] => [
  {
    stage: 'Submitted',
    state: 'current',
    timestamp: submittedAt,
    note: `Claim registered with ${documentCount} supporting document${
      documentCount === 1 ? '' : 's'
    }.`,
  },
  {
    stage: 'Under review',
    state: 'upcoming',
    note: 'Queued for claims assessor assignment.',
  },
  {
    stage: 'Decision',
    state: 'upcoming',
    note: 'Final approval or rejection will be updated here.',
  },
];

export const claimService = {
  async fetchClaims(
    settings: ApiSettings,
    existingLocalClaims: Claim[] | null,
  ): Promise<Claim[]> {
    if (settings.simulationOverride === 'error') {
      await simulateDelay(settings.simulatedDelayMs);
      throw new Error(
        'Could not load claims history. Simulated network error is active.',
      );
    }

    if (settings.simulationOverride === 'empty') {
      await simulateDelay(settings.simulatedDelayMs);
      return [];
    }

    if (settings.mode === 'json-server') {
      const baseUrl = settings.jsonServerBaseUrl.replace(/\/+$/, '');
      const [remoteClaims] = await Promise.all([
        fetchJsonWithTimeout<Claim[]>(`${baseUrl}/claims`),
        simulateDelay(
          Math.max(450, Math.round(settings.simulatedDelayMs * 0.85)),
        ),
      ]);
      return [...remoteClaims].sort(
        (a, b) =>
          new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime(),
      );
    }

    await simulateDelay(
      Math.max(450, Math.round(settings.simulatedDelayMs * 0.85)),
    );
    const source = existingLocalClaims ?? (mockDb.claims as Claim[]);
    return source
      .map(claim => ({
        ...claim,
        documents: claim.documents.map(doc => ({ ...doc })),
        timeline: claim.timeline.map(step => ({ ...step })),
      }))
      .sort(
        (a, b) =>
          new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime(),
      );
  },

  async createClaim(
    payload: RaiseClaimPayload,
    settings: ApiSettings,
  ): Promise<Claim> {
    const now = new Date().toISOString();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newClaim: Claim = {
      id: `clm-${Date.now()}`,
      claimNumber: `CLM-2026-${randomSuffix}`,
      policyId: payload.policyId,
      policyNumber: payload.policyNumber,
      planName: payload.planName,
      claimType: payload.claimType,
      incidentDate: payload.incidentDate,
      submittedAt: now,
      estimatedAmount: payload.estimatedAmount,
      description: payload.description.trim(),
      status: 'Submitted',
      documents: payload.documents,
      timeline: buildInitialTimeline(now, payload.documents.length),
    };

    if (settings.mode === 'json-server') {
      const baseUrl = settings.jsonServerBaseUrl.replace(/\/+$/, '');
      const [created] = await Promise.all([
        fetchJsonWithTimeout<Claim>(`${baseUrl}/claims`, {
          method: 'POST',
          body: JSON.stringify(newClaim),
        }),
        simulateDelay(Math.max(450, settings.simulatedDelayMs)),
      ]);
      return created;
    }

    await simulateDelay(Math.max(600, settings.simulatedDelayMs));
    return newClaim;
  },

  async updateClaim(claim: Claim, settings: ApiSettings): Promise<Claim> {
    if (settings.mode !== 'json-server') {
      return claim;
    }
    const baseUrl = settings.jsonServerBaseUrl.replace(/\/+$/, '');
    return fetchJsonWithTimeout<Claim>(`${baseUrl}/claims/${claim.id}`, {
      method: 'PUT',
      body: JSON.stringify(claim),
    });
  },

  buildNextStageClaim(
    claim: Claim,
    decisionOutcome: 'Approved' | 'Rejected' = 'Approved',
  ): Claim {
    const now = new Date().toISOString();

    if (claim.status === 'Submitted') {
      const updatedTimeline: ClaimTimelineStep[] = [
        {
          ...claim.timeline[0],
          state: 'completed',
        },
        {
          stage: 'Under review',
          state: 'current',
          timestamp: now,
          note: 'Assigned to Asego claims specialist for document verification.',
        },
        {
          stage: 'Decision',
          state: 'upcoming',
          note: 'Approval or rejection expected shortly.',
        },
      ];
      return {
        ...claim,
        status: 'Under review',
        timeline: updatedTimeline,
      };
    }

    if (claim.status === 'Under review') {
      const isApproved = decisionOutcome === 'Approved';
      const updatedTimeline: ClaimTimelineStep[] = [
        {
          ...claim.timeline[0],
          state: 'completed',
        },
        {
          ...claim.timeline[1],
          state: 'completed',
        },
        isApproved
          ? {
              stage: 'Approved',
              state: 'completed',
              timestamp: now,
              note: 'Claim approved after document verification. Payout initiated.',
            }
          : {
              stage: 'Rejected',
              state: 'rejected',
              timestamp: now,
              note: 'Claim declined: submitted invoices did not meet policy terms.',
            },
      ];

      return {
        ...claim,
        status: decisionOutcome,
        approvedAmount: isApproved ? claim.estimatedAmount : undefined,
        timeline: updatedTimeline,
      };
    }

    return claim;
  },
};
