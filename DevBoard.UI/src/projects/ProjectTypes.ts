// Projects types for Redux
import { Project } from '../shared/defs/SharedTypes';

export interface ProjectState {
  projects: Project[];
  selectedProjectId: number | null;
  isLoading: boolean;
  error: string | null;
}

export interface FetchProjectsRequestAction {
  type: 'projects/FETCH_REQUEST';
}

export interface FetchProjectsSuccessAction {
  type: 'projects/FETCH_SUCCESS';
  payload: Project[];
}

export interface FetchProjectsFailureAction {
  type: 'projects/FETCH_FAILURE';
  payload: string;
}

export interface CreateProjectRequestAction {
  type: 'projects/CREATE_REQUEST';
  payload: {
    name: string;
    description: string;
    priority: string;
    tags?: string[];
  };
}

export interface CreateProjectSuccessAction {
  type: 'projects/CREATE_SUCCESS';
  payload: Project;
}

export interface CreateProjectFailureAction {
  type: 'projects/CREATE_FAILURE';
  payload: string;
}

export interface UpdateProjectRequestAction {
  type: 'projects/UPDATE_REQUEST';
  payload: {
    id: number;
    data: Partial<Project>;
  };
}

export interface UpdateProjectSuccessAction {
  type: 'projects/UPDATE_SUCCESS';
  payload: Project;
}

export interface UpdateProjectFailureAction {
  type: 'projects/UPDATE_FAILURE';
  payload: string;
}

export interface DeleteProjectRequestAction {
  type: 'projects/DELETE_REQUEST';
  payload: number;
}

export interface DeleteProjectSuccessAction {
  type: 'projects/DELETE_SUCCESS';
  payload: number;
}

export interface DeleteProjectFailureAction {
  type: 'projects/DELETE_FAILURE';
  payload: string;
}

export interface SelectProjectAction {
  type: 'projects/SELECT';
  payload: number;
}

export interface SetLoadingAction {
  type: 'projects/SET_LOADING';
  payload: boolean;
}

export interface SetErrorAction {
  type: 'projects/SET_ERROR';
  payload: string | null;
}

export type ProjectAction =
  | FetchProjectsRequestAction
  | FetchProjectsSuccessAction
  | FetchProjectsFailureAction
  | CreateProjectRequestAction
  | CreateProjectSuccessAction
  | CreateProjectFailureAction
  | UpdateProjectRequestAction
  | UpdateProjectSuccessAction
  | UpdateProjectFailureAction
  | DeleteProjectRequestAction
  | DeleteProjectSuccessAction
  | DeleteProjectFailureAction
  | SelectProjectAction
  | SetLoadingAction
  | SetErrorAction;
