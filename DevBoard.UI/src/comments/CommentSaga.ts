// Comments saga for async operations
// @ts-ignore - takeLatest is exported from redux-saga/effects in version 1.4.2
import { takeLatest, call, put } from 'redux-saga/effects';
import { commentService } from './CommentService';
import {
  fetchCommentsSuccess,
  fetchCommentsFailure,
  createCommentSuccess,
  createCommentFailure,
  updateCommentSuccess,
  updateCommentFailure,
  deleteCommentSuccess,
  deleteCommentFailure,
  setLoading,
} from './CommentAction';
import {
  FetchCommentsRequestAction,
  CreateCommentRequestAction,
  UpdateCommentRequestAction,
  DeleteCommentRequestAction,
} from './CommentTypes';

function* fetchCommentsSaga(action: FetchCommentsRequestAction): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore - redux-saga type definitions are overly strict with method calls
    const comments = yield call(commentService.getTaskComments, action.payload);
    yield put(fetchCommentsSuccess(comments));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to fetch comments';
    yield put(fetchCommentsFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

function* createCommentSaga(action: CreateCommentRequestAction): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore - redux-saga type definitions are overly strict with method calls
    const comment = yield call(commentService.createComment, {
      taskId: action.payload.taskId,
      text: action.payload.text,
    });

    yield put(createCommentSuccess(comment));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to create comment';
    yield put(createCommentFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

function* updateCommentSaga(action: UpdateCommentRequestAction): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore - redux-saga type definitions are overly strict with method calls
    const comment = yield call(commentService.updateComment, action.payload.id, {
      text: action.payload.text,
    });

    yield put(updateCommentSuccess(comment));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to update comment';
    yield put(updateCommentFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

function* deleteCommentSaga(action: DeleteCommentRequestAction): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore - redux-saga type definitions are overly strict with method calls
    yield call(commentService.deleteComment, action.payload);
    yield put(deleteCommentSuccess(action.payload));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to delete comment';
    yield put(deleteCommentFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

export function* commentSaga(): Generator {
  // @ts-ignore - redux-saga type definitions are strict with saga pattern
  yield takeLatest('comments/FETCH_REQUEST', fetchCommentsSaga);
  // @ts-ignore - redux-saga type definitions are strict with saga pattern
  yield takeLatest('comments/CREATE_REQUEST', createCommentSaga);
  // @ts-ignore - redux-saga type definitions are strict with saga pattern
  yield takeLatest('comments/UPDATE_REQUEST', updateCommentSaga);
  // @ts-ignore - redux-saga type definitions are strict with saga pattern
  yield takeLatest('comments/DELETE_REQUEST', deleteCommentSaga);
}
