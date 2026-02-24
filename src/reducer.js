export const initialState = {
  count: 0,
  todos: [],
  loading: false,
  error: null,
  validationErrors: {},
  auth: {
    user: { id: 1, name: 'John Doe', role: 'editor' },
    isAuthenticated: true
  }
};

export const reducer = (state, action) => {
  switch (action.type) {
    case 'INCREMENT':
      return { ...state, count: state.count + 1, error: null };
    
    case 'DECREMENT':
      return { ...state, count: state.count - 1, error: null };
    
    case 'ADD_TODO':
      return { 
        ...state, 
        todos: [...state.todos, { id: Date.now(), text: action.payload }],
        error: null,
        validationErrors: {}
      };
    
    case 'REMOVE_TODO':
      return { 
        ...state, 
        todos: state.todos.filter(todo => todo.id !== action.payload),
        error: null
      };
    
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    
    case 'SET_ERROR':
      return { 
        ...state, 
        error: action.payload,
        loading: false
      };
    
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    
    case 'SET_VALIDATION_ERROR':
      return {
        ...state,
        validationErrors: {
          ...state.validationErrors,
          [action.payload.field]: action.payload.message
        }
      };
    
    case 'CLEAR_VALIDATION_ERRORS':
      return { ...state, validationErrors: {} };
    
    case 'LOGIN':
      return {
        ...state,
        auth: {
          user: action.payload,
          isAuthenticated: true
        },
        error: null
      };
    
    case 'LOGOUT':
      return {
        ...state,
        auth: {
          user: null,
          isAuthenticated: false
        }
      };
    
    case 'CHANGE_ROLE':
      return {
        ...state,
        auth: {
          ...state.auth,
          user: { ...state.auth.user, role: action.payload }
        }
      };
    
    default:
      return state;
  }
};
