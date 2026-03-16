import { User, Permissions } from '../shared/defs/SharedTypes';

export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
  permissions: Permissions;
  error: string | null;
  token: string | null;
}

export interface LoginRequestAction {
  type: 'auth/LOGIN_REQUEST';
  payload: {
    email: string;
    password: string;
  };
}

export interface LoginSuccessAction {
  type: 'auth/LOGIN_SUCCESS';
  payload: {
    user: User;
    permissions: Permissions;
    token: string;
  };
}

export interface LoginFailureAction {
  type: 'auth/LOGIN_FAILURE';
  payload: string;
}

export interface LogoutAction {
  type: 'auth/LOGOUT';
}

export interface SetLoadingAction {
  type: 'auth/SET_LOADING';
  payload: boolean;
}

export interface SetErrorAction {
  type: 'auth/SET_ERROR';
  payload: string | null;
}

export interface RegisterRequestAction {
  type: 'auth/REGISTER_REQUEST';
  payload: {
    username: string;
    email: string;
    password: string;
    role: string;
  };
}

export interface RegisterSuccessAction {
  type: 'auth/REGISTER_SUCCESS';
  payload: {
    user: User;
    token: string;
  };
}

export interface RegisterFailureAction {
  type: 'auth/REGISTER_FAILURE';
  payload: string;
}

export type AuthAction =
  | LoginRequestAction
  | LoginSuccessAction
  | LoginFailureAction
  | LogoutAction
  | SetLoadingAction
  | SetErrorAction
  | RegisterRequestAction
  | RegisterSuccessAction
  | RegisterFailureAction;