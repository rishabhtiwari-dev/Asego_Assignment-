export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  customerId: string;
  city: string;
  memberSince: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthSession {
  token: string;
  user: UserProfile;
  loggedInAt: string;
}
