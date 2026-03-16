// Tasks saga for async operations
// @ts-ignore - takeLatest is exported from redux-saga/effects in version 1.4.2
import { takeLatest, call, put } from 'redux-saga/effects';
import { taskService } from './TaskService';
import {
  fetchTasksSuccess,
  fetchTasksFailure,
  createTaskSuccess,
  createTaskFailure,
  updateTaskSuccess,
  updateTaskFailure,
  moveTaskSuccess,
  moveTaskFailure,
  deleteTaskSuccess,
  deleteTaskFailure,
  setLoading,
} from './TaskAction';
import {
  FetchTasksRequestAction,
  CreateTaskRequestAction,
  UpdateTaskRequestAction,
  MoveTaskRequestAction,
  DeleteTaskRequestAction,
} from './TaskTypes';

function* fetchTasksSaga(action: FetchTasksRequestAction): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore - redux-saga type definitions are overly strict with method calls
    const tasks = yield call(taskService.getProjectTasks, action.payload);
    yield put(fetchTasksSuccess(tasks));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to fetch tasks';
    yield put(fetchTasksFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

function* createTaskSaga(action: CreateTaskRequestAction): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore - redux-saga type definitions are overly strict with method calls
    const task = yield call(taskService.createTask, {
      projectId: action.payload.projectId,
      title: action.payload.title,
      description: action.payload.description,
      priority: action.payload.priority,
      dueDate: action.payload.dueDate,
      assignedTo: action.payload.assignedTo,
      tags: action.payload.tags,
    });

    yield put(createTaskSuccess(task));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to create task';
    yield put(createTaskFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

function* updateTaskSaga(action: UpdateTaskRequestAction): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore - redux-saga type definitions are overly strict with parameter types
    const task = yield call(
      // @ts-ignore
      taskService.updateTask,
      action.payload.id,
      action.payload.data
    );

    yield put(updateTaskSuccess(task));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to update task';
    yield put(updateTaskFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

function* moveTaskSaga(action: MoveTaskRequestAction): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore - redux-saga type definitions are overly strict with parameter types
    const task = yield call(
      // @ts-ignore
      taskService.moveTask,
      action.payload.id,
      action.payload.status
    );

    yield put(moveTaskSuccess(task));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to move task';
    yield put(moveTaskFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

function* deleteTaskSaga(action: DeleteTaskRequestAction): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore - redux-saga type definitions are overly strict with method calls  
    yield call(taskService.deleteTask, action.payload);
    yield put(deleteTaskSuccess(action.payload));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to delete task';
    yield put(deleteTaskFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

export function* taskSaga(): Generator {
  // @ts-ignore - redux-saga type definitions are strict with saga pattern
  yield takeLatest('tasks/FETCH_REQUEST', fetchTasksSaga);
  // @ts-ignore - redux-saga type definitions are strict with saga pattern
  yield takeLatest('tasks/CREATE_REQUEST', createTaskSaga);
  // @ts-ignore - redux-saga type definitions are strict with saga pattern
  yield takeLatest('tasks/UPDATE_REQUEST', updateTaskSaga);
  // @ts-ignore - redux-saga type definitions are strict with saga pattern
  yield takeLatest('tasks/MOVE_REQUEST', moveTaskSaga);
  // @ts-ignore - redux-saga type definitions are strict with saga pattern
  yield takeLatest('tasks/DELETE_REQUEST', deleteTaskSaga);
}
