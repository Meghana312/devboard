// Auth reducer
import { AuthState, AuthAction } from "./AuthTypes";

const initialState: AuthState = {
  isAuthenticated: false,
  isLoading: false,
  user: null,
  permissions: {},
  error: null,
  token: null,
};

export const authReducer = (
  state = initialState,
  action: AuthAction,
): AuthState => {
  switch (action.type) {
    case "auth/LOGIN_REQUEST":
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case "auth/LOGIN_SUCCESS":
      return {
        ...state,
        isAuthenticated: true,
        isLoading: false,
        user: action.payload.user,
        permissions: action.payload.permissions,
        token: action.payload.token,
        error: null,
      };

    case "auth/LOGIN_FAILURE":
      return {
        ...state,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
        user: null,
        token: null,
      };

    case "auth/LOGOUT":
      return initialState;

    case "auth/REGISTER_REQUEST":
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case "auth/REGISTER_SUCCESS":
      return {
        ...state,
        isAuthenticated: true,
        isLoading: false,
        user: action.payload.user,
        token: action.payload.token,
        error: null,
      };

    case "auth/REGISTER_FAILURE":
      return {
        ...state,
        isAuthenticated: false,
        isLoading: false,
        error: action.payload,
        user: null,
        token: null,
      };
    case "auth/SET_LOADING":
      return {
        ...state,
        isLoading: action.payload,
      };

    case "auth/SET_ERROR":
      return {
        ...state,
        error: action.payload,
      };

    default:
      return state;
  }
};
