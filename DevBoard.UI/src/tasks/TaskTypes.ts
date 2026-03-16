// Tasks types for Redux
import { Task } from '../shared/defs/SharedTypes';

export interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  error: string | null;
}

export interface FetchTasksRequestAction {
  type: 'tasks/FETCH_REQUEST';
  payload: number; // projectId
}

export interface FetchTasksSuccessAction {
  type: 'tasks/FETCH_SUCCESS';
  payload: Task[];
}

export interface FetchTasksFailureAction {
  type: 'tasks/FETCH_FAILURE';
  payload: string;
}

export interface CreateTaskRequestAction {
  type: 'tasks/CREATE_REQUEST';
  payload: {
    projectId: number;
    title: string;
    description: string;
    priority: Task['priority'];
    dueDate: string;
    assignedTo: number;
    tags?: string[];
  };
}

export interface CreateTaskSuccessAction {
  type: 'tasks/CREATE_SUCCESS';
  payload: Task;
}

export interface CreateTaskFailureAction {
  type: 'tasks/CREATE_FAILURE';
  payload: string;
}

export interface UpdateTaskRequestAction {
  type: 'tasks/UPDATE_REQUEST';
  payload: {
    id: number;
    data: Partial<Task>;
  };
}

export interface UpdateTaskSuccessAction {
  type: 'tasks/UPDATE_SUCCESS';
  payload: Task;
}

export interface UpdateTaskFailureAction {
  type: 'tasks/UPDATE_FAILURE';
  payload: string;
}

export interface MoveTaskRequestAction {
  type: 'tasks/MOVE_REQUEST';
  payload: {
    id: number;
    status: Task['status'];
  };
}

export interface MoveTaskSuccessAction {
  type: 'tasks/MOVE_SUCCESS';
  payload: Task;
}

export interface MoveTaskFailureAction {
  type: 'tasks/MOVE_FAILURE';
  payload: string;
}

export interface DeleteTaskRequestAction {
  type: 'tasks/DELETE_REQUEST';
  payload: number;
}

export interface DeleteTaskSuccessAction {
  type: 'tasks/DELETE_SUCCESS';
  payload: number;
}

export interface DeleteTaskFailureAction {
  type: 'tasks/DELETE_FAILURE';
  payload: string;
}

export interface SetLoadingAction {
  type: 'tasks/SET_LOADING';
  payload: boolean;
}

export interface SetErrorAction {
  type: 'tasks/SET_ERROR';
  payload: string | null;
}

export type TaskAction =
  | FetchTasksRequestAction
  | FetchTasksSuccessAction
  | FetchTasksFailureAction
  | CreateTaskRequestAction
  | CreateTaskSuccessAction
  | CreateTaskFailureAction
  | UpdateTaskRequestAction
  | UpdateTaskSuccessAction
  | UpdateTaskFailureAction
  | MoveTaskRequestAction
  | MoveTaskSuccessAction
  | MoveTaskFailureAction
  | DeleteTaskRequestAction
  | DeleteTaskSuccessAction
  | DeleteTaskFailureAction
  | SetLoadingAction
  | SetErrorAction;
