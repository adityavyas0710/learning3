// Middleware-based state management
export const createStore = (reducer, initialState, middlewares = []) => {
  let state = initialState;
  let listeners = [];

  const getState = () => state;

  const subscribe = (listener) => {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  };

  const dispatch = (action) => {
    // Apply middlewares
    const chain = middlewares.map(middleware => 
      middleware({ getState, dispatch })
    );
    
    const enhancedDispatch = chain.reduceRight(
      (next, middleware) => middleware(next),
      (action) => {
        state = reducer(state, action);
        listeners.forEach(listener => listener());
        return action;
      }
    );

    return enhancedDispatch(action);
  };

  return { getState, dispatch, subscribe };
};
