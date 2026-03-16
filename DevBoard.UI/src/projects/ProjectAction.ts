// Projects actions
import {
  FetchProjectsRequestAction,
  FetchProjectsSuccessAction,
  FetchProjectsFailureAction,
  CreateProjectRequestAction,
  CreateProjectSuccessAction,
  CreateProjectFailureAction,
  UpdateProjectRequestAction,
  UpdateProjectSuccessAction,
  UpdateProjectFailureAction,
  DeleteProjectRequestAction,
  DeleteProjectSuccessAction,
  DeleteProjectFailureAction,
  SelectProjectAction,
  SetLoadingAction,
  SetErrorAction,
} from './ProjectTypes';
import { Project } from '../shared/defs/SharedTypes';

export const fetchProjectsRequest = (): FetchProjectsRequestAction => ({
  type: 'projects/FETCH_REQUEST',
});

export const fetchProjectsSuccess = (projects: Project[]): FetchProjectsSuccessAction => ({
  type: 'projects/FETCH_SUCCESS',
  payload: projects,
});

export const fetchProjectsFailure = (error: string): FetchProjectsFailureAction => ({
  type: 'projects/FETCH_FAILURE',
  payload: error,
});

export const createProjectRequest = (
  name: string,
  description: string,
  priority: string,
  tags?: string[]
): CreateProjectRequestAction => ({
  type: 'projects/CREATE_REQUEST',
  payload: { name, description, priority, tags },
});

export const createProjectSuccess = (project: Project): CreateProjectSuccessAction => ({
  type: 'projects/CREATE_SUCCESS',
  payload: project,
});

export const createProjectFailure = (error: string): CreateProjectFailureAction => ({
  type: 'projects/CREATE_FAILURE',
  payload: error,
});

export const updateProjectRequest = (
  id: number,
  data: Partial<Project>
): UpdateProjectRequestAction => ({
  type: 'projects/UPDATE_REQUEST',
  payload: { id, data },
});

export const updateProjectSuccess = (project: Project): UpdateProjectSuccessAction => ({
  type: 'projects/UPDATE_SUCCESS',
  payload: project,
});

export const updateProjectFailure = (error: string): UpdateProjectFailureAction => ({
  type: 'projects/UPDATE_FAILURE',
  payload: error,
});

export const deleteProjectRequest = (id: number): DeleteProjectRequestAction => ({
  type: 'projects/DELETE_REQUEST',
  payload: id,
});

export const deleteProjectSuccess = (id: number): DeleteProjectSuccessAction => ({
  type: 'projects/DELETE_SUCCESS',
  payload: id,
});

export const deleteProjectFailure = (error: string): DeleteProjectFailureAction => ({
  type: 'projects/DELETE_FAILURE',
  payload: error,
});

export const selectProject = (projectId: number): SelectProjectAction => ({
  type: 'projects/SELECT',
  payload: projectId,
});

export const setLoading = (loading: boolean): SetLoadingAction => ({
  type: 'projects/SET_LOADING',
  payload: loading,
});

export const setError = (error: string | null): SetErrorAction => ({
  type: 'projects/SET_ERROR',
  payload: error,
});
