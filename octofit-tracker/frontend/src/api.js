/**
 * API configuration utility
 * Builds the API base URL from Vite environment variables
 */

export const getApiBaseUrl = () => {
  const codespaceName = import.meta.env.VITE_CODESPACE_NAME;
  
  if (!codespaceName) {
    console.warn(
      'VITE_CODESPACE_NAME is not defined. Please set it in .env.local or your environment. ' +
      'Falling back to localhost. Example: VITE_CODESPACE_NAME=my-codespace'
    );
    return 'http://localhost:8000/api';
  }
  
  return `https://${codespaceName}-8000.app.github.dev/api`;
};

export const apiClient = {
  async fetchUsers() {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/users`);
    if (!response.ok) throw new Error('Failed to fetch users');
    const data = await response.json();
    return data.data || [];
  },

  async fetchTeams() {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/teams`);
    if (!response.ok) throw new Error('Failed to fetch teams');
    const data = await response.json();
    return data.data || [];
  },

  async fetchActivities() {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/activities`);
    if (!response.ok) throw new Error('Failed to fetch activities');
    const data = await response.json();
    return data.data || [];
  },

  async fetchLeaderboard() {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/leaderboard`);
    if (!response.ok) throw new Error('Failed to fetch leaderboard');
    const data = await response.json();
    return data.data || [];
  },

  async fetchWorkouts() {
    const baseUrl = getApiBaseUrl();
    const response = await fetch(`${baseUrl}/workouts`);
    if (!response.ok) throw new Error('Failed to fetch workouts');
    const data = await response.json();
    return data.data || [];
  },
};
