// Redux Root Saga
import { fork } from 'redux-saga/effects';
import { authSaga } from '../auth';
import { projectSaga } from '../projects';
import { taskSaga } from '../tasks';
import { commentSaga } from '../comments';

export function* rootSaga() {
  yield fork(authSaga);
  yield fork(projectSaga);
  yield fork(taskSaga);
  yield fork(commentSaga);
}
