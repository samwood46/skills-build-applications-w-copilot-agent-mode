import { useState, useEffect } from 'react';
import { apiClient } from '../api';

/**
 * Teams Component
 * Fetches teams from: https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/teams
 */
export default function Teams() {
  const [teams, setTeams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadTeams = async () => {
      try {
        setLoading(true);
        const data = await apiClient.fetchTeams();
        setTeams(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadTeams();
  }, []);

  if (loading) return <div className="container"><p>Loading teams...</p></div>;
  if (error) return <div className="container"><p className="error">Error: {error}</p></div>;

  return (
    <div className="container">
      <h1>Teams</h1>
      <div className="grid">
        {teams.map((team) => (
          <div key={team._id} className="card">
            <h3>{team.icon} {team.name}</h3>
            <p>{team.description}</p>
            <p><strong>Members:</strong> {team.members.length}</p>
            <p><strong>Total Points:</strong> {team.totalPoints}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
