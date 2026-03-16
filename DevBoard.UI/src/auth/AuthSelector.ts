// Auth selectors
import { RootState } from '../redux/store';
import { AuthState } from './AuthTypes';
import { User, Permissions } from '../shared/defs/SharedTypes';

export const selectAuthState = (state: RootState): AuthState => state.auth;

export const selectIsAuthenticated = (state: RootState): boolean =>
  state.auth.isAuthenticated;

export const selectUser = (state: RootState): User | null => state.auth.user;

export const selectUserId = (state: RootState): number | null =>
  state.auth.user?.id ?? null;

export const selectPermissions = (state: RootState): Permissions =>
  state.auth.permissions;

export const selectIsLoading = (state: RootState): boolean => state.auth.isLoading;

export const selectError = (state: RootState): string | null => state.auth.error;

export const selectToken = (state: RootState): string | null => state.auth.token;

export const selectHasPermission = (permission: string) => (state: RootState): boolean => {
  const permissions = selectPermissions(state);
  const userId = selectUserId(state);

  if (!userId || !permissions) return false;

  const userPermissions = permissions[userId.toString()];
  return userPermissions?.[permission] ?? false;
};
