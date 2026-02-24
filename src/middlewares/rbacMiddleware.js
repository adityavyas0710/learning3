const permissions = {
  admin: ['*'],
  editor: ['ADD_TODO', 'REMOVE_TODO', 'INCREMENT', 'DECREMENT'],
  viewer: ['INCREMENT', 'DECREMENT']
};

const protectedActions = [
  'ADD_TODO',
  'REMOVE_TODO',
  'DELETE_USER',
  'UPDATE_SETTINGS'
];

export const rbacMiddleware = (store) => (next) => (action) => {
  const state = store.getState();
  const userRole = state.auth?.user?.role || 'viewer';

  if (protectedActions.includes(action.type)) {
    const userPermissions = permissions[userRole] || [];
    
    const hasPermission = 
      userPermissions.includes('*') || 
      userPermissions.includes(action.type);

    if (!hasPermission) {
      store.dispatch({
        type: 'SET_ERROR',
        payload: {
          message: `Permission denied: ${userRole} cannot perform ${action.type}`,
          code: 'FORBIDDEN'
        }
      });
      return;
    }
  }

  return next(action);
};
