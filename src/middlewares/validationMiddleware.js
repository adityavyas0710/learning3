const validators = {
  ADD_TODO: (action) => {
    if (!action.payload || typeof action.payload !== 'string') {
      throw new Error('Todo text must be a non-empty string');
    }
    if (action.payload.length > 100) {
      throw new Error('Todo text must be less than 100 characters');
    }
    return true;
  },
  UPDATE_USER: (action) => {
    if (!action.payload?.email?.includes('@')) {
      throw new Error('Invalid email format');
    }
    return true;
  }
};

export const validationMiddleware = (store) => (next) => (action) => {
  if (!action.type) {
    throw new Error('Action must have a type');
  }

  const validator = validators[action.type];
  if (validator) {
    try {
      validator(action);
    } catch (error) {
      store.dispatch({
        type: 'SET_VALIDATION_ERROR',
        payload: { field: action.type, message: error.message }
      });
      return;
    }
  }

  return next(action);
};
