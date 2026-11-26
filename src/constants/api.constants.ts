import type { ApiMode, SimulationOverride } from '../types';

export const SIMULATION_STATE_OPTIONS: {
  key: SimulationOverride;
  label: string;
}[] = [
  { key: 'normal', label: 'Normal Data' },
  { key: 'error', label: 'API Error' },
  { key: 'empty', label: 'Empty List' },
];

export const DELAY_PRESETS_MS = [300, 800, 1800];

export const API_MODE_OPTIONS: { key: ApiMode; label: string }[] = [
  { key: 'local', label: 'Local JSON (APK)' },
  { key: 'json-server', label: 'json-server' },
];
