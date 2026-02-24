import { useState } from 'react';
import { useSelector, useDispatch } from './StoreContext';
import { ErrorDisplay } from './components/ErrorBoundary';
import { RoleSelector } from './components/RoleSelector';

const Counter = () => {
  const count = useSelector(state => state.count);
  const dispatch = useDispatch();

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h2>Counter: {count}</h2>
      <button onClick={() => dispatch({ type: 'INCREMENT' })}>+</button>
      <button onClick={() => dispatch({ type: 'DECREMENT' })}>-</button>
    </div>
  );
};

const TodoList = () => {
  const todos = useSelector(state => state.todos);
  const loading = useSelector(state => state.loading);
  const validationErrors = useSelector(state => state.validationErrors);
  const dispatch = useDispatch();
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (input.trim()) {
      dispatch({ type: 'CLEAR_VALIDATION_ERRORS' });
      dispatch({ type: 'ADD_TODO', payload: input });
      setInput('');
    }
  };

  const addTodoAsync = () => {
    dispatch((dispatch) => {
      dispatch({ type: 'SET_LOADING', payload: true });
      setTimeout(() => {
        dispatch({ type: 'CLEAR_VALIDATION_ERRORS' });
        dispatch({ type: 'ADD_TODO', payload: input });
        dispatch({ type: 'SET_LOADING', payload: false });
        setInput('');
      }, 1000);
    });
  };

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', margin: '10px' }}>
      <h2>Todo List (Protected)</h2>
      <input 
        value={input} 
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter todo"
        style={{ 
          borderColor: validationErrors.ADD_TODO ? 'red' : '#ccc',
          padding: '5px'
        }}
      />
      <button onClick={addTodo}>Add</button>
      <button onClick={addTodoAsync}>Add Async</button>
      
      {validationErrors.ADD_TODO && (
        <div style={{ color: 'red', fontSize: '12px', marginTop: '5px' }}>
          {validationErrors.ADD_TODO}
        </div>
      )}
      
      {loading && <p>Loading...</p>}
      
      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => dispatch({ type: 'REMOVE_TODO', payload: todo.id })}>
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

const App = () => {
  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '20px' }}>
      <h1>Middleware + React State (Full Stack)</h1>
      <p>Features: Validation, Error Handling, CORS, RBAC</p>
      
      <ErrorDisplay />
      <RoleSelector />
      <Counter />
      <TodoList />
    </div>
  );
};

export default App;
