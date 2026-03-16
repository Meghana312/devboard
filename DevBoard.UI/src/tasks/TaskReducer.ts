// Tasks reducer
import { TaskState, TaskAction } from './TaskTypes';

const initialState: TaskState = {
  tasks: [],
  isLoading: false,
  error: null,
};

export const taskReducer = (state = initialState, action: TaskAction): TaskState => {
  switch (action.type) {
    case 'tasks/FETCH_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'tasks/FETCH_SUCCESS':
      return {
        ...state,
        tasks: action.payload,
        isLoading: false,
        error: null,
      };

    case 'tasks/FETCH_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'tasks/CREATE_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'tasks/CREATE_SUCCESS':
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
        isLoading: false,
        error: null,
      };

    case 'tasks/CREATE_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'tasks/UPDATE_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'tasks/UPDATE_SUCCESS':
    case 'tasks/MOVE_SUCCESS':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? action.payload : t
        ),
        isLoading: false,
        error: null,
      };

    case 'tasks/UPDATE_FAILURE':
    case 'tasks/MOVE_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'tasks/MOVE_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'tasks/DELETE_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'tasks/DELETE_SUCCESS':
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
        isLoading: false,
        error: null,
      };

    case 'tasks/DELETE_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'tasks/SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };

    case 'tasks/SET_ERROR':
      return {
        ...state,
        error: action.payload,
      };

    default:
      return state;
  }
};
