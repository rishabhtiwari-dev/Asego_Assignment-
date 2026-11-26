import { useCallback, useEffect, useMemo, useState } from 'react';
import { Alert } from 'react-native';
import {
  API_MODE_OPTIONS,
  DEFAULT_API_SETTINGS,
  DELAY_PRESETS_MS,
  SIMULATION_STATE_OPTIONS,
} from '../../constants';
import { useApp } from '../../store';
import type {
  ApiMode,
  SelectableOption,
  SimulationOverride,
} from '../../types';
import { formatDisplayDate, getInitials } from '../../utils';

const EMPTY_VALUE = '—';

export const useProfileSettingsScreen = () => {
  const { session, apiSettings, updateApiSettings, logout } = useApp();

  const [serverUrlDraft, setServerUrlDraft] = useState(
    apiSettings.jsonServerBaseUrl,
  );
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    setServerUrlDraft(apiSettings.jsonServerBaseUrl);
  }, [apiSettings.jsonServerBaseUrl]);

  const user = session?.user ?? null;

  const profile = useMemo(
    () => ({
      initials: user ? getInitials(user.name) : 'PP',
      name: user?.name ?? 'Policyholder',
      email: user?.email ?? EMPTY_VALUE,
      customerIdLabel: `ID: ${user?.customerId ?? EMPTY_VALUE}`,
      phone: user?.phone ?? EMPTY_VALUE,
      city: user?.city ?? EMPTY_VALUE,
      memberSince: user ? formatDisplayDate(user.memberSince) : EMPTY_VALUE,
    }),
    [user],
  );

  const handleModeChange = useCallback(
    async (mode: ApiMode) => {
      setApplying(true);
      try {
        await updateApiSettings({
          mode,
          jsonServerBaseUrl:
            serverUrlDraft.trim() || apiSettings.jsonServerBaseUrl,
        });
      } finally {
        setApplying(false);
      }
    },
    [apiSettings.jsonServerBaseUrl, serverUrlDraft, updateApiSettings],
  );

  const handleOverrideChange = useCallback(
    async (simulationOverride: SimulationOverride) => {
      setApplying(true);
      try {
        await updateApiSettings({ simulationOverride });
      } finally {
        setApplying(false);
      }
    },
    [updateApiSettings],
  );

  const handleDelayChange = useCallback(
    async (simulatedDelayMs: number) => {
      setApplying(true);
      try {
        await updateApiSettings({ simulatedDelayMs });
      } finally {
        setApplying(false);
      }
    },
    [updateApiSettings],
  );

  const handleSaveServerUrl = useCallback(async () => {
    setApplying(true);
    try {
      await updateApiSettings({
        jsonServerBaseUrl:
          serverUrlDraft.trim() || DEFAULT_API_SETTINGS.jsonServerBaseUrl,
      });
    } finally {
      setApplying(false);
    }
  }, [serverUrlDraft, updateApiSettings]);

  const handleLogoutPress = useCallback(() => {
    Alert.alert(
      'Log Out',
      'Logging out will clear your local session, cached claims, and simulator preferences. Continue?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: () => {
            logout().catch(() => undefined);
          },
        },
      ],
    );
  }, [logout]);

  const modeOptions = useMemo<SelectableOption<ApiMode>[]>(
    () =>
      API_MODE_OPTIONS.map(option => ({
        key: option.key,
        label: option.label,
        isSelected: apiSettings.mode === option.key,
        onPress: () => {
          handleModeChange(option.key);
        },
      })),
    [apiSettings.mode, handleModeChange],
  );

  const simulationOptions = useMemo<SelectableOption<SimulationOverride>[]>(
    () =>
      SIMULATION_STATE_OPTIONS.map(option => ({
        key: option.key,
        label: option.label,
        isSelected: apiSettings.simulationOverride === option.key,
        onPress: () => {
          handleOverrideChange(option.key);
        },
      })),
    [apiSettings.simulationOverride, handleOverrideChange],
  );

  const delayOptions = useMemo<SelectableOption<number>[]>(
    () =>
      DELAY_PRESETS_MS.map(ms => ({
        key: ms,
        label: `${ms} ms`,
        isSelected: apiSettings.simulatedDelayMs === ms,
        onPress: () => {
          handleDelayChange(ms);
        },
      })),
    [apiSettings.simulatedDelayMs, handleDelayChange],
  );

  return {
    profile,
    serverUrlDraft,
    applying,
    showServerUrlInput: apiSettings.mode === 'json-server',
    modeOptions,
    simulationOptions,
    delayOptions,
    setServerUrlDraft,
    handleSaveServerUrl,
    handleLogoutPress,
  };
};
