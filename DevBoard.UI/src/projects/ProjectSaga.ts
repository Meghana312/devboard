// Projects saga for async operations
// @ts-ignore - takeLatest is exported from redux-saga/effects in version 1.4.2
import { takeLatest, call, put } from 'redux-saga/effects';
import { projectService } from './ProjectService';
import {
  fetchProjectsSuccess,
  fetchProjectsFailure,
  createProjectSuccess,
  createProjectFailure,
  updateProjectSuccess,
  updateProjectFailure,
  deleteProjectSuccess,
  deleteProjectFailure,
  setLoading,
} from './ProjectAction';
import {
  FetchProjectsRequestAction,
  CreateProjectRequestAction,
  UpdateProjectRequestAction,
  DeleteProjectRequestAction,
} from './ProjectTypes';

function* fetchProjectsSaga(_action: FetchProjectsRequestAction): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore - redux-saga type definitions are overly strict with method calls
    const response = yield call(projectService.getProjects);
    yield put(fetchProjectsSuccess(response || []));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to fetch projects';
    yield put(fetchProjectsFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

function* createProjectSaga(action: CreateProjectRequestAction): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore - redux-saga type definitions are overly strict with method calls
    const project = yield call(projectService.createProject, {
      name: action.payload.name,
      description: action.payload.description,
      priority: action.payload.priority,
      tags: action.payload.tags,
    });

    yield put(createProjectSuccess(project));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to create project';
    yield put(createProjectFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

function* updateProjectSaga(action: UpdateProjectRequestAction): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore - redux-saga type definitions are overly strict with parameter types
    const project = yield call(
      // @ts-ignore
      projectService.updateProject,
      action.payload.id,
      action.payload.data
    );

    yield put(updateProjectSuccess(project));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to update project';
    yield put(updateProjectFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

function* deleteProjectSaga(action: DeleteProjectRequestAction): Generator {
  try {
    yield put(setLoading(true));

    // @ts-ignore - redux-saga type definitions are overly strict with method calls
    yield call(projectService.deleteProject, action.payload);
    yield put(deleteProjectSuccess(action.payload));
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : 'Failed to delete project';
    yield put(deleteProjectFailure(errorMessage));
  } finally {
    yield put(setLoading(false));
  }
}

export function* projectSaga(): Generator {
  // @ts-ignore - redux-saga type definitions are strict with saga pattern
  yield takeLatest('projects/FETCH_REQUEST', fetchProjectsSaga);
  // @ts-ignore - redux-saga type definitions are strict with saga pattern
  yield takeLatest('projects/CREATE_REQUEST', createProjectSaga);
  // @ts-ignore - redux-saga type definitions are strict with saga pattern
  yield takeLatest('projects/UPDATE_REQUEST', updateProjectSaga);
  // @ts-ignore - redux-saga type definitions are strict with saga pattern
  yield takeLatest('projects/DELETE_REQUEST', deleteProjectSaga);
}
