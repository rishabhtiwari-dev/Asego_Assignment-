import mockDb from '../../mock-api/db.json';
import type { ApiSettings, Policy } from '../types';
import { fetchJsonWithTimeout, simulateDelay } from './apiClient';

export const policyService = {
  async fetchPolicies(settings: ApiSettings): Promise<Policy[]> {
    if (settings.simulationOverride === 'error') {
      await simulateDelay(settings.simulatedDelayMs);
      throw new Error(
        'Unable to sync policy wallet. Simulated network error is active.',
      );
    }

    if (settings.simulationOverride === 'empty') {
      await simulateDelay(settings.simulatedDelayMs);
      return [];
    }

    if (settings.mode === 'json-server') {
      const baseUrl = settings.jsonServerBaseUrl.replace(/\/+$/, '');
      const [policies] = await Promise.all([
        fetchJsonWithTimeout<Policy[]>(`${baseUrl}/policies`),
        simulateDelay(settings.simulatedDelayMs),
      ]);
      return policies;
    }

    await simulateDelay(settings.simulatedDelayMs);
    return (mockDb.policies as Policy[]).map(policy => ({
      ...policy,
      benefits: [...policy.benefits],
    }));
  },
};
