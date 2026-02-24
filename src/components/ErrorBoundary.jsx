import { useSelector, useDispatch } from '../StoreContext';

export const ErrorDisplay = () => {
  const error = useSelector(state => state.error);
  const dispatch = useDispatch();

  if (!error) return null;

  return (
    <div style={{
      padding: '15px',
      margin: '10px',
      backgroundColor: '#fee',
      border: '1px solid #c00',
      borderRadius: '4px'
    }}>
      <strong>Error:</strong> {error.message}
      {error.code && <span> (Code: {error.code})</span>}
      <button 
        onClick={() => dispatch({ type: 'CLEAR_ERROR' })}
        style={{ marginLeft: '10px' }}
      >
        Dismiss
      </button>
    </div>
  );
};
