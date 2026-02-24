import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { StoreProvider } from './StoreContext';
import { createStore } from './store';
import { reducer, initialState } from './reducer';
import {
  loggerMiddleware,
  asyncMiddleware,
  validationMiddleware,
  errorMiddleware,
  rbacMiddleware,
  corsMiddleware
} from './middlewares';

const store = createStore(
  reducer,
  initialState,
  [
    errorMiddleware,
    validationMiddleware,
    rbacMiddleware,
    corsMiddleware,
    asyncMiddleware,
    loggerMiddleware
  ]
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <StoreProvider store={store}>
      <App />
    </StoreProvider>
  </React.StrictMode>
);
