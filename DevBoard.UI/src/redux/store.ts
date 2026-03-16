// Redux Store Configuration
import { createStore, applyMiddleware } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { rootReducer } from './RootReducer';
import { rootSaga } from './RootSaga';

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;

// Create saga middleware
const sagaMiddleware = createSagaMiddleware();

// Enable Redux DevTools extension if available
const composeEnhancers =
  (typeof window !== 'undefined' &&
    (window as any).__REDUX_DEVTOOLS_EXTENSION_COMPOSE__) ||
  ((middleware: any) => (reducer: any) => createStore(reducer, middleware));

// Create store with saga middleware
export const store = createStore(rootReducer, composeEnhancers(applyMiddleware(sagaMiddleware)));

// Run root saga
sagaMiddleware.run(rootSaga);
