export const errorMiddleware = (store) => (next) => (action) => {
  try {
    return next(action);
  } catch (error) {
    console.error('Error in action:', action.type, error);
    store.dispatch({
      type: 'SET_ERROR',
      payload: {
        message: error.message,
        action: action.type,
        timestamp: Date.now()
      }
    });
  }
};
