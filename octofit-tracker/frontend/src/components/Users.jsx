import { useState, useEffect } from 'react';
import { apiClient } from '../api';

/**
 * Users Component
 * Fetches users from: https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/users
 */
export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        const data = await apiClient.fetchUsers();
        setUsers(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadUsers();
  }, []);

  if (loading) return <div className="container"><p>Loading users...</p></div>;
  if (error) return <div className="container"><p className="error">Error: {error}</p></div>;

  return (
    <div className="container">
      <h1>Users</h1>
      <div className="grid">
        {users.map((user) => (
          <div key={user._id} className="card">
            <h3>{user.username}</h3>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Points:</strong> {user.points}</p>
            {user.firstName && <p><strong>Name:</strong> {user.firstName} {user.lastName}</p>}
            {user.bio && <p><strong>Bio:</strong> {user.bio}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
