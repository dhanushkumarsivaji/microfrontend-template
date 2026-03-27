import { createContext, useContext } from 'react';
import type { UserProfile } from '@mfe/shared';

interface AuthContextValue {
  isAuthenticated: boolean;
  user?: UserProfile;
  /** Check if the user has at least one of the given roles */
  hasRole: (...roles: string[]) => boolean;
}

export const AuthContext = createContext<AuthContextValue>({
  isAuthenticated: false,
  hasRole: () => false,
});

export const useAuth = () => useContext(AuthContext);
export const useHasRole = (...roles: string[]) => useContext(AuthContext).hasRole(...roles);
