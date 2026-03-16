// Comments actions
import {
  FetchCommentsRequestAction,
  FetchCommentsSuccessAction,
  FetchCommentsFailureAction,
  CreateCommentRequestAction,
  CreateCommentSuccessAction,
  CreateCommentFailureAction,
  UpdateCommentRequestAction,
  UpdateCommentSuccessAction,
  UpdateCommentFailureAction,
  DeleteCommentRequestAction,
  DeleteCommentSuccessAction,
  DeleteCommentFailureAction,
  SetLoadingAction,
  SetErrorAction,
} from './CommentTypes';
import { Comment } from '../shared/defs/SharedTypes';

export const fetchCommentsRequest = (taskId: number): FetchCommentsRequestAction => ({
  type: 'comments/FETCH_REQUEST',
  payload: taskId,
});

export const fetchCommentsSuccess = (comments: Comment[]): FetchCommentsSuccessAction => ({
  type: 'comments/FETCH_SUCCESS',
  payload: comments,
});

export const fetchCommentsFailure = (error: string): FetchCommentsFailureAction => ({
  type: 'comments/FETCH_FAILURE',
  payload: error,
});

export const createCommentRequest = (taskId: number, text: string): CreateCommentRequestAction => ({
  type: 'comments/CREATE_REQUEST',
  payload: { taskId, text },
});

export const createCommentSuccess = (comment: Comment): CreateCommentSuccessAction => ({
  type: 'comments/CREATE_SUCCESS',
  payload: comment,
});

export const createCommentFailure = (error: string): CreateCommentFailureAction => ({
  type: 'comments/CREATE_FAILURE',
  payload: error,
});

export const updateCommentRequest = (id: number, text: string): UpdateCommentRequestAction => ({
  type: 'comments/UPDATE_REQUEST',
  payload: { id, text },
});

export const updateCommentSuccess = (comment: Comment): UpdateCommentSuccessAction => ({
  type: 'comments/UPDATE_SUCCESS',
  payload: comment,
});

export const updateCommentFailure = (error: string): UpdateCommentFailureAction => ({
  type: 'comments/UPDATE_FAILURE',
  payload: error,
});

export const deleteCommentRequest = (id: number): DeleteCommentRequestAction => ({
  type: 'comments/DELETE_REQUEST',
  payload: id,
});

export const deleteCommentSuccess = (id: number): DeleteCommentSuccessAction => ({
  type: 'comments/DELETE_SUCCESS',
  payload: id,
});

export const deleteCommentFailure = (error: string): DeleteCommentFailureAction => ({
  type: 'comments/DELETE_FAILURE',
  payload: error,
});

export const setLoading = (loading: boolean): SetLoadingAction => ({
  type: 'comments/SET_LOADING',
  payload: loading,
});

export const setError = (error: string | null): SetErrorAction => ({
  type: 'comments/SET_ERROR',
  payload: error,
});
