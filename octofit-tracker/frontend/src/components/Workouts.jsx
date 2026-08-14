import { useState, useEffect } from 'react';
import { apiClient } from '../api';

/**
 * Workouts Component
 * Fetches workouts from: https://${VITE_CODESPACE_NAME}-8000.app.github.dev/api/workouts
 */
export default function Workouts() {
  const [workouts, setWorkouts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadWorkouts = async () => {
      try {
        setLoading(true);
        const data = await apiClient.fetchWorkouts();
        setWorkouts(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadWorkouts();
  }, []);

  if (loading) return <div className="container"><p>Loading workouts...</p></div>;
  if (error) return <div className="container"><p className="error">Error: {error}</p></div>;

  return (
    <div className="container">
      <h1>💪 Workout Suggestions</h1>
      <div className="grid">
        {workouts.map((workout) => (
          <div key={workout._id} className="card">
            <h3>{workout.title}</h3>
            <p>{workout.description}</p>
            <p><strong>Type:</strong> {workout.type}</p>
            <p><strong>Difficulty:</strong> {workout.difficulty}</p>
            <p><strong>Duration:</strong> {workout.duration} min</p>
            <p><strong>Calories:</strong> {workout.calories}</p>
            <p><strong>Exercises:</strong></p>
            <ul>
              {workout.exercises.map((exercise, idx) => (
                <li key={idx}>{exercise}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
