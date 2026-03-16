// Auth actions
import {
  LoginRequestAction,
  LoginSuccessAction,
  LoginFailureAction,
  LogoutAction,
  SetLoadingAction,
  SetErrorAction,
} from './AuthTypes';
import { User, Permissions } from '../shared/defs/SharedTypes';

export const loginRequest = (email: string, password: string): LoginRequestAction => ({
  type: 'auth/LOGIN_REQUEST',
  payload: { email, password },
});

export const loginSuccess = (
  user: User,
  permissions: Permissions,
  token: string
): LoginSuccessAction => ({
  type: 'auth/LOGIN_SUCCESS',
  payload: { user, permissions, token },
});

export const loginFailure = (error: string): LoginFailureAction => ({
  type: 'auth/LOGIN_FAILURE',
  payload: error,
});

export const logout = (): LogoutAction => ({
  type: 'auth/LOGOUT',
});

export const setLoading = (loading: boolean): SetLoadingAction => ({
  type: 'auth/SET_LOADING',
  payload: loading,
});

export const setError = (error: string | null): SetErrorAction => ({
  type: 'auth/SET_ERROR',
  payload: error,
});

export const registerRequest = (
  username: string,
  email: string,
  password: string,
  role: string
) => ({
  type: 'auth/REGISTER_REQUEST' as const,
  payload: { username, email, password, role },
});

export const registerSuccess = (
  user: User,
  token: string
) => ({
  type: 'auth/REGISTER_SUCCESS' as const,
  payload: { user, token },
});

export const registerFailure = (error: string) => ({
  type: 'auth/REGISTER_FAILURE' as const,
  payload: error,
});