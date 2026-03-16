// Auth saga for async operations
// @ts-ignore - takeLatest is exported from redux-saga/effects in version 1.4.2
import { takeLatest, call, put } from 'redux-saga/effects';
import { authService } from './AuthService';
import {
  loginSuccess,
  loginFailure,
  setLoading,
  registerFailure,
  registerSuccess,
} from './AuthAction';
import { LoginRequestAction } from './AuthTypes';

function* loginSaga(action: LoginRequestAction): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore
    const response = yield call(authService.login, {
      email: action.payload.email,
      password: action.payload.password,
    });

    localStorage.setItem('token', (response as any).token);

    yield put(
      loginSuccess(
        {
          id: 0,
          name: (response as any).username,
          email: (response as any).email,
          roleId: 0,
        },
        {},
        (response as any).token
      )
    );
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Login failed. Please try again.';
    yield put(loginFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

function* registerSaga(action: any): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore
    const response = yield call(authService.register, {
      username: action.payload.username,
      email: action.payload.email,
      password: action.payload.password,
      role: action.payload.role,
    });

    localStorage.setItem('token', (response as any).token);

    yield put(
      registerSuccess(
        {
          id: 0,
          name: (response as any).username,
          email: (response as any).email,
          roleId: 0,
        },
        (response as any).token
      )
    );
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Registration failed. Please try again.';
    yield put(registerFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

export function* authSaga(): Generator {
  // @ts-ignore
  yield takeLatest('auth/LOGIN_REQUEST', loginSaga);
  // @ts-ignore
  yield takeLatest('auth/REGISTER_REQUEST', registerSaga);
}