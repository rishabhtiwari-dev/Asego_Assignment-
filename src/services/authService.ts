import mockDb from '../../mock-api/db.json';
import { AUTH_CONSTANTS, DEMO_CREDENTIALS } from '../constants';
import type { AuthSession, LoginCredentials, UserProfile } from '../types';
import { simulateDelay } from './apiClient';
import { storageService } from './storageService';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthSession> {
    await simulateDelay(AUTH_CONSTANTS.loginDelayMs);

    const normalizedEmail = credentials.email.trim().toLowerCase();
    const expectedEmail = DEMO_CREDENTIALS.email.toLowerCase();

    if (
      normalizedEmail !== expectedEmail ||
      credentials.password !== DEMO_CREDENTIALS.password
    ) {
      throw new Error(
        'Invalid credentials. Please check your email and password or use the demo account.',
      );
    }

    const user = (mockDb.users[0] as UserProfile) ?? {
      id: 'usr-asego-001',
      name: 'Rishabh Sharma',
      email: DEMO_CREDENTIALS.email,
      phone: '+91 98204 51234',
      customerId: 'ASG-CUST-48291',
      city: 'Bengaluru, KA',
      memberSince: '2024-03-12',
    };

    const session: AuthSession = {
      token: `mock-jwt-${Date.now()}`,
      user,
      loggedInAt: new Date().toISOString(),
    };

    await storageService.saveAuthSession(session);
    return session;
  },

  async logout(): Promise<void> {
    await storageService.clearAllSessionState();
  },
};
