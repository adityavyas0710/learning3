import { useSelector, useDispatch } from '../StoreContext';

export const RoleSelector = () => {
  const user = useSelector(state => state.auth.user);
  const dispatch = useDispatch();

  const roles = ['admin', 'editor', 'viewer'];

  return (
    <div style={{ 
      padding: '15px', 
      border: '1px solid #ccc', 
      margin: '10px',
      backgroundColor: '#f9f9f9'
    }}>
      <h3>User: {user?.name}</h3>
      <label>
        Current Role: 
        <select 
          value={user?.role || 'viewer'}
          onChange={(e) => dispatch({ type: 'CHANGE_ROLE', payload: e.target.value })}
          style={{ marginLeft: '10px' }}
        >
          {roles.map(role => (
            <option key={role} value={role}>{role}</option>
          ))}
        </select>
      </label>
      <div style={{ marginTop: '10px', fontSize: '12px', color: '#666' }}>
        <strong>Permissions:</strong>
        <ul>
          <li>admin: All actions</li>
          <li>editor: Add/Remove todos, Counter</li>
          <li>viewer: Counter only</li>
        </ul>
      </div>
    </div>
  );
};
