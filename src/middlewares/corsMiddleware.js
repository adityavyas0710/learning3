const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  'https://app.example.com'
];

export const corsMiddleware = (store) => (next) => (action) => {
  if (action.type?.startsWith('API_')) {
    const origin = action.meta?.origin || window.location.origin;
    
    if (!allowedOrigins.includes(origin)) {
      store.dispatch({
        type: 'SET_ERROR',
        payload: {
          message: `CORS error: Origin ${origin} not allowed`,
          code: 'CORS_ERROR'
        }
      });
      return;
    }
  }

  return next(action);
};
