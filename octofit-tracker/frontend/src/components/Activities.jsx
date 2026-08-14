import { useState, useEffect } from 'react';
import { apiClient } from '../api';

/**
 * Activities Component
 * Fetches activities from: https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/activities
 */
export default function Activities() {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadActivities = async () => {
      try {
        setLoading(true);
        const data = await apiClient.fetchActivities();
        setActivities(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadActivities();
  }, []);

  if (loading) return <div className="container"><p>Loading activities...</p></div>;
  if (error) return <div className="container"><p className="error">Error: {error}</p></div>;

  return (
    <div className="container">
      <h1>Activities</h1>
      <div className="grid">
        {activities.map((activity) => (
          <div key={activity._id} className="card">
            <h3>{activity.type}</h3>
            <p><strong>Duration:</strong> {activity.duration} min</p>
            <p><strong>Intensity:</strong> {activity.intensity}</p>
            <p><strong>Points Earned:</strong> {activity.pointsEarned}</p>
            {activity.distance && <p><strong>Distance:</strong> {activity.distance} km</p>}
            {activity.calories && <p><strong>Calories:</strong> {activity.calories}</p>}
            {activity.description && <p>{activity.description}</p>}
            <p><small>{new Date(activity.date).toLocaleDateString()}</small></p>
          </div>
        ))}
      </div>
    </div>
  );
}
