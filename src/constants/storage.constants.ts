export const STORAGE_KEYS = {
  authSession: '@policypocket/auth_session',
  claimsList: '@policypocket/claims_list',
  apiSettings: '@policypocket/api_settings',
} as const;

export const DEFAULT_API_SETTINGS = {
  mode: 'local' as const,
  jsonServerBaseUrl: 'http://10.0.2.2:3001',
  simulationOverride: 'normal' as const,
  simulatedDelayMs: 800,
};
