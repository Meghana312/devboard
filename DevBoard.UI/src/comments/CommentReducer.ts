// Comments reducer
import { CommentState, CommentAction } from './CommentTypes';

const initialState: CommentState = {
  comments: [],
  isLoading: false,
  error: null,
};

export const commentReducer = (
  state = initialState,
  action: CommentAction
): CommentState => {
  switch (action.type) {
    case 'comments/FETCH_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'comments/FETCH_SUCCESS':
      return {
        ...state,
        comments: action.payload,
        isLoading: false,
        error: null,
      };

    case 'comments/FETCH_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'comments/CREATE_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'comments/CREATE_SUCCESS':
      return {
        ...state,
        comments: [...state.comments, action.payload],
        isLoading: false,
        error: null,
      };

    case 'comments/CREATE_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'comments/UPDATE_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'comments/UPDATE_SUCCESS':
      return {
        ...state,
        comments: state.comments.map((c) =>
          c.id === action.payload.id ? action.payload : c
        ),
        isLoading: false,
        error: null,
      };

    case 'comments/UPDATE_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'comments/DELETE_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'comments/DELETE_SUCCESS':
      return {
        ...state,
        comments: state.comments.filter((c) => c.id !== action.payload),
        isLoading: false,
        error: null,
      };

    case 'comments/DELETE_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'comments/SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };

    case 'comments/SET_ERROR':
      return {
        ...state,
        error: action.payload,
      };

    default:
      return state;
  }
};
