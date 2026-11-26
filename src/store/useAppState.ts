import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_API_SETTINGS } from '../constants';
import {
  authService,
  claimService,
  policyService,
  storageService,
} from '../services';
import type {
  ApiSettings,
  AuthSession,
  Claim,
  LoginCredentials,
  Policy,
  RaiseClaimPayload,
} from '../types';

export interface AppContextValue {
  isHydrating: boolean;
  session: AuthSession | null;
  policies: Policy[];
  policiesLoading: boolean;
  policiesError: string | null;
  claims: Claim[];
  claimsLoading: boolean;
  claimsError: string | null;
  apiSettings: ApiSettings;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshPolicies: () => Promise<void>;
  refreshClaims: () => Promise<void>;
  createClaim: (payload: RaiseClaimPayload) => Promise<Claim>;
  simulateClaimProgress: (
    claimId: string,
    decisionOutcome?: 'Approved' | 'Rejected',
  ) => Promise<void>;
  updateApiSettings: (partial: Partial<ApiSettings>) => Promise<void>;
}

export const useAppState = (): AppContextValue => {
  const [isHydrating, setIsHydrating] = useState(true);
  const [session, setSession] = useState<AuthSession | null>(null);

  const [policies, setPolicies] = useState<Policy[]>([]);
  const [policiesLoading, setPoliciesLoading] = useState(false);
  const [policiesError, setPoliciesError] = useState<string | null>(null);

  const [claims, setClaims] = useState<Claim[]>([]);
  const [claimsLoading, setClaimsLoading] = useState(false);
  const [claimsError, setClaimsError] = useState<string | null>(null);

  const [apiSettings, setApiSettings] =
    useState<ApiSettings>(DEFAULT_API_SETTINGS);

  const loadPoliciesWithSettings = useCallback(
    async (settings: ApiSettings) => {
      setPoliciesLoading(true);
      setPoliciesError(null);
      try {
        const data = await policyService.fetchPolicies(settings);
        setPolicies(data);
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Failed to load policies.';
        setPoliciesError(message);
      } finally {
        setPoliciesLoading(false);
      }
    },
    [],
  );

  const loadClaimsWithSettings = useCallback(
    async (settings: ApiSettings, storedClaimsOverride?: Claim[] | null) => {
      setClaimsLoading(true);
      setClaimsError(null);
      try {
        const storedClaims =
          storedClaimsOverride !== undefined
            ? storedClaimsOverride
            : await storageService.loadStoredClaims();
        const data = await claimService.fetchClaims(settings, storedClaims);
        setClaims(data);
        if (settings.simulationOverride === 'normal') {
          await storageService.saveStoredClaims(data);
        }
      } catch (error) {
        const message =
          error instanceof Error ? error.message : 'Failed to load claims.';
        setClaimsError(message);
      } finally {
        setClaimsLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    let mounted = true;
    const hydrate = async () => {
      try {
        const [savedSession, savedSettings, savedClaims] = await Promise.all([
          storageService.loadAuthSession(),
          storageService.loadApiSettings(),
          storageService.loadStoredClaims(),
        ]);

        if (!mounted) {
          return;
        }

        setApiSettings(savedSettings);
        if (savedSession) {
          setSession(savedSession);
          await Promise.all([
            loadPoliciesWithSettings(savedSettings),
            loadClaimsWithSettings(savedSettings, savedClaims),
          ]);
        }
      } finally {
        if (mounted) {
          setIsHydrating(false);
        }
      }
    };

    hydrate();
    return () => {
      mounted = false;
    };
  }, [loadClaimsWithSettings, loadPoliciesWithSettings]);

  const login = useCallback(
    async (credentials: LoginCredentials) => {
      const createdSession = await authService.login(credentials);
      setSession(createdSession);
      await Promise.all([
        loadPoliciesWithSettings(apiSettings),
        loadClaimsWithSettings(apiSettings, null),
      ]);
    },
    [apiSettings, loadClaimsWithSettings, loadPoliciesWithSettings],
  );

  const logout = useCallback(async () => {
    await authService.logout();
    setSession(null);
    setPolicies([]);
    setPoliciesError(null);
    setPoliciesLoading(false);
    setClaims([]);
    setClaimsError(null);
    setClaimsLoading(false);
    setApiSettings(DEFAULT_API_SETTINGS);
  }, []);

  const refreshPolicies = useCallback(async () => {
    await loadPoliciesWithSettings(apiSettings);
  }, [apiSettings, loadPoliciesWithSettings]);

  const refreshClaims = useCallback(async () => {
    await loadClaimsWithSettings(apiSettings);
  }, [apiSettings, loadClaimsWithSettings]);

  const createClaim = useCallback(
    async (payload: RaiseClaimPayload): Promise<Claim> => {
      const created = await claimService.createClaim(payload, apiSettings);
      setClaims(prev => {
        const updated = [created, ...prev];
        storageService.saveStoredClaims(updated).catch(() => undefined);
        return updated;
      });
      return created;
    },
    [apiSettings],
  );

  const simulateClaimProgress = useCallback(
    async (
      claimId: string,
      decisionOutcome: 'Approved' | 'Rejected' = 'Approved',
    ) => {
      const target = claims.find(item => item.id === claimId);
      if (!target) {
        return;
      }

      const nextClaim = claimService.buildNextStageClaim(
        target,
        decisionOutcome,
      );
      const updated = claims.map(item =>
        item.id === claimId ? nextClaim : item,
      );

      setClaims(updated);
      storageService.saveStoredClaims(updated).catch(() => undefined);

      if (apiSettings.mode === 'json-server') {
        await claimService
          .updateClaim(nextClaim, apiSettings)
          .catch(() => undefined);
      }
    },
    [apiSettings, claims],
  );

  const updateApiSettings = useCallback(
    async (partial: Partial<ApiSettings>) => {
      const next = { ...apiSettings, ...partial };
      setApiSettings(next);
      await storageService.saveApiSettings(next);
      await Promise.all([
        loadPoliciesWithSettings(next),
        loadClaimsWithSettings(next),
      ]);
    },
    [apiSettings, loadClaimsWithSettings, loadPoliciesWithSettings],
  );

  return {
    isHydrating,
    session,
    policies,
    policiesLoading,
    policiesError,
    claims,
    claimsLoading,
    claimsError,
    apiSettings,
    login,
    logout,
    refreshPolicies,
    refreshClaims,
    createClaim,
    simulateClaimProgress,
    updateApiSettings,
  };
};
