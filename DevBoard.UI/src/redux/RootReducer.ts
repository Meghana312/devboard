// Redux Root Reducer
import { combineReducers } from 'redux';
import { authReducer } from '../auth';
import { projectReducer } from '../projects';
import { taskReducer } from '../tasks';
import { commentReducer } from '../comments';

export const rootReducer = combineReducers({
  auth: authReducer,
  projects: projectReducer,
  tasks: taskReducer,
  comments: commentReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
