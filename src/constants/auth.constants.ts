import type { LoginCredentials } from '../types';

export const DEMO_CREDENTIALS: LoginCredentials = {
  email: 'rishabh@asego.in',
  password: 'Policy@2026',
};

export const AUTH_CONSTANTS = {
  brandName: 'PolicyPocket',
  brandTagline: 'Asego Policy Wallet & Claims Tracker',
  loginDelayMs: 650,
} as const;
