// Projects reducer
import { ProjectState, ProjectAction } from './ProjectTypes';

const initialState: ProjectState = {
  projects: [],
  selectedProjectId: null,
  isLoading: false,
  error: null,
};

export const projectReducer = (
  state = initialState,
  action: ProjectAction
): ProjectState => {
  switch (action.type) {
    case 'projects/FETCH_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'projects/FETCH_SUCCESS':
      return {
        ...state,
        projects: action.payload,
        isLoading: false,
        error: null,
      };

    case 'projects/FETCH_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'projects/CREATE_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'projects/CREATE_SUCCESS':
      return {
        ...state,
        projects: [...state.projects, action.payload],
        isLoading: false,
        error: null,
      };

    case 'projects/CREATE_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'projects/UPDATE_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'projects/UPDATE_SUCCESS':
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === action.payload.id ? action.payload : p
        ),
        isLoading: false,
        error: null,
      };

    case 'projects/UPDATE_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'projects/DELETE_REQUEST':
      return {
        ...state,
        isLoading: true,
        error: null,
      };

    case 'projects/DELETE_SUCCESS':
      return {
        ...state,
        projects: state.projects.filter((p) => p.id !== action.payload),
        isLoading: false,
        error: null,
      };

    case 'projects/DELETE_FAILURE':
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case 'projects/SELECT':
      return {
        ...state,
        selectedProjectId: action.payload,
      };

    case 'projects/SET_LOADING':
      return {
        ...state,
        isLoading: action.payload,
      };

    case 'projects/SET_ERROR':
      return {
        ...state,
        error: action.payload,
      };

    default:
      return state;
  }
};
