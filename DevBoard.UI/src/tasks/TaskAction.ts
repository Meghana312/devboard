// Tasks actions
import {
  FetchTasksRequestAction,
  FetchTasksSuccessAction,
  FetchTasksFailureAction,
  CreateTaskRequestAction,
  CreateTaskSuccessAction,
  CreateTaskFailureAction,
  UpdateTaskRequestAction,
  UpdateTaskSuccessAction,
  UpdateTaskFailureAction,
  MoveTaskRequestAction,
  MoveTaskSuccessAction,
  MoveTaskFailureAction,
  DeleteTaskRequestAction,
  DeleteTaskSuccessAction,
  DeleteTaskFailureAction,
  SetLoadingAction,
  SetErrorAction,
} from './TaskTypes';
import { Task } from '../shared/defs/SharedTypes';

export const fetchTasksRequest = (projectId: number): FetchTasksRequestAction => ({
  type: 'tasks/FETCH_REQUEST',
  payload: projectId,
});

export const fetchTasksSuccess = (tasks: Task[]): FetchTasksSuccessAction => ({
  type: 'tasks/FETCH_SUCCESS',
  payload: tasks,
});

export const fetchTasksFailure = (error: string): FetchTasksFailureAction => ({
  type: 'tasks/FETCH_FAILURE',
  payload: error,
});

export const createTaskRequest = (
  projectId: number,
  title: string,
  description: string,
  priority: Task['priority'],
  dueDate: string,
  assignedTo: number,
  tags?: string[]
): CreateTaskRequestAction => ({
  type: 'tasks/CREATE_REQUEST',
  payload: { projectId, title, description, priority, dueDate, assignedTo, tags },
});

export const createTaskSuccess = (task: Task): CreateTaskSuccessAction => ({
  type: 'tasks/CREATE_SUCCESS',
  payload: task,
});

export const createTaskFailure = (error: string): CreateTaskFailureAction => ({
  type: 'tasks/CREATE_FAILURE',
  payload: error,
});

export const updateTaskRequest = (
  id: number,
  data: Partial<Task>
): UpdateTaskRequestAction => ({
  type: 'tasks/UPDATE_REQUEST',
  payload: { id, data },
});

export const updateTaskSuccess = (task: Task): UpdateTaskSuccessAction => ({
  type: 'tasks/UPDATE_SUCCESS',
  payload: task,
});

export const updateTaskFailure = (error: string): UpdateTaskFailureAction => ({
  type: 'tasks/UPDATE_FAILURE',
  payload: error,
});

export const moveTaskRequest = (
  id: number,
  status: Task['status']
): MoveTaskRequestAction => ({
  type: 'tasks/MOVE_REQUEST',
  payload: { id, status },
});

export const moveTaskSuccess = (task: Task): MoveTaskSuccessAction => ({
  type: 'tasks/MOVE_SUCCESS',
  payload: task,
});

export const moveTaskFailure = (error: string): MoveTaskFailureAction => ({
  type: 'tasks/MOVE_FAILURE',
  payload: error,
});

export const deleteTaskRequest = (id: number): DeleteTaskRequestAction => ({
  type: 'tasks/DELETE_REQUEST',
  payload: id,
});

export const deleteTaskSuccess = (id: number): DeleteTaskSuccessAction => ({
  type: 'tasks/DELETE_SUCCESS',
  payload: id,
});

export const deleteTaskFailure = (error: string): DeleteTaskFailureAction => ({
  type: 'tasks/DELETE_FAILURE',
  payload: error,
});

export const setLoading = (loading: boolean): SetLoadingAction => ({
  type: 'tasks/SET_LOADING',
  payload: loading,
});

export const setError = (error: string | null): SetErrorAction => ({
  type: 'tasks/SET_ERROR',
  payload: error,
});
