import { DEFAULT_API_SETTINGS, DEMO_CREDENTIALS } from '../src/constants';
import { authService, claimService, policyService } from '../src/services';

describe('mock services', () => {
  it('authenticates hardcoded demo credentials and rejects invalid ones', async () => {
    const session = await authService.login(DEMO_CREDENTIALS);
    expect(session.user.email).toBe(DEMO_CREDENTIALS.email);

    await expect(
      authService.login({
        email: DEMO_CREDENTIALS.email,
        password: 'wrong-password',
      }),
    ).rejects.toThrow();
  });

  it('loads policies with delay and supports simulated error & empty states', async () => {
    const fastSettings = { ...DEFAULT_API_SETTINGS, simulatedDelayMs: 10 };
    const policies = await policyService.fetchPolicies(fastSettings);
    expect(policies.length).toBeGreaterThan(0);

    const empty = await policyService.fetchPolicies({
      ...fastSettings,
      simulationOverride: 'empty',
    });
    expect(empty).toEqual([]);

    await expect(
      policyService.fetchPolicies({
        ...fastSettings,
        simulationOverride: 'error',
      }),
    ).rejects.toThrow();
  });

  it('creates a claim with Submitted status and progresses through Under review to Approved/Rejected', async () => {
    const fastSettings = { ...DEFAULT_API_SETTINGS, simulatedDelayMs: 10 };
    const created = await claimService.createClaim(
      {
        policyId: 'pol-001',
        policyNumber: 'POL-TRV-2026-8841',
        planName: 'Asego Global Travel Shield',
        claimType: 'Baggage Delay / Loss',
        incidentDate: '2026-11-20',
        estimatedAmount: 14000,
        description: 'Delayed baggage claim with airline report and bill.',
        documents: [
          {
            id: 'att-1',
            name: 'receipt.jpg',
            size: 256000,
            mimeType: 'image/jpeg',
            uri: 'file://receipt.jpg',
            isImage: true,
          },
        ],
      },
      fastSettings,
    );

    expect(created.status).toBe('Submitted');
    expect(created.timeline[0].stage).toBe('Submitted');

    const underReview = claimService.buildNextStageClaim(created);
    expect(underReview.status).toBe('Under review');
    expect(underReview.timeline[1].state).toBe('current');

    const approved = claimService.buildNextStageClaim(underReview, 'Approved');
    expect(approved.status).toBe('Approved');
    expect(approved.approvedAmount).toBe(14000);

    const rejected = claimService.buildNextStageClaim(underReview, 'Rejected');
    expect(rejected.status).toBe('Rejected');
    expect(rejected.timeline[2].state).toBe('rejected');
  });
});
