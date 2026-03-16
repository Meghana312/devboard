// Comments types for Redux
import { Comment } from '../shared/defs/SharedTypes';

export interface CommentState {
  comments: Comment[];
  isLoading: boolean;
  error: string | null;
}

export interface FetchCommentsRequestAction {
  type: 'comments/FETCH_REQUEST';
  payload: number; // taskId
}

export interface FetchCommentsSuccessAction {
  type: 'comments/FETCH_SUCCESS';
  payload: Comment[];
}

export interface FetchCommentsFailureAction {
  type: 'comments/FETCH_FAILURE';
  payload: string;
}

export interface CreateCommentRequestAction {
  type: 'comments/CREATE_REQUEST';
  payload: {
    taskId: number;
    text: string;
  };
}

export interface CreateCommentSuccessAction {
  type: 'comments/CREATE_SUCCESS';
  payload: Comment;
}

export interface CreateCommentFailureAction {
  type: 'comments/CREATE_FAILURE';
  payload: string;
}

export interface UpdateCommentRequestAction {
  type: 'comments/UPDATE_REQUEST';
  payload: {
    id: number;
    text: string;
  };
}

export interface UpdateCommentSuccessAction {
  type: 'comments/UPDATE_SUCCESS';
  payload: Comment;
}

export interface UpdateCommentFailureAction {
  type: 'comments/UPDATE_FAILURE';
  payload: string;
}

export interface DeleteCommentRequestAction {
  type: 'comments/DELETE_REQUEST';
  payload: number;
}

export interface DeleteCommentSuccessAction {
  type: 'comments/DELETE_SUCCESS';
  payload: number;
}

export interface DeleteCommentFailureAction {
  type: 'comments/DELETE_FAILURE';
  payload: string;
}

export interface SetLoadingAction {
  type: 'comments/SET_LOADING';
  payload: boolean;
}

export interface SetErrorAction {
  type: 'comments/SET_ERROR';
  payload: string | null;
}

export type CommentAction =
  | FetchCommentsRequestAction
  | FetchCommentsSuccessAction
  | FetchCommentsFailureAction
  | CreateCommentRequestAction
  | CreateCommentSuccessAction
  | CreateCommentFailureAction
  | UpdateCommentRequestAction
  | UpdateCommentSuccessAction
  | UpdateCommentFailureAction
  | DeleteCommentRequestAction
  | DeleteCommentSuccessAction
  | DeleteCommentFailureAction
  | SetLoadingAction
  | SetErrorAction;
