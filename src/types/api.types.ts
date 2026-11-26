export type ApiMode = 'local' | 'json-server';

export type SimulationOverride = 'normal' | 'error' | 'empty';

export interface ApiSettings {
  mode: ApiMode;
  jsonServerBaseUrl: string;
  simulationOverride: SimulationOverride;
  simulatedDelayMs: number;
}
