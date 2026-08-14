import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Users from './components/Users';
import Teams from './components/Teams';
import Activities from './components/Activities';
import Leaderboard from './components/Leaderboard';
import Workouts from './components/Workouts';
import { getApiBaseUrl } from './api';
import './App.css';

function Home() {
  const apiUrl = getApiBaseUrl();
  return (
    <div className="container">
      <h1>🏋️ OctoFit Tracker</h1>
      <p>Welcome to the ultimate fitness tracking platform!</p>
      <div className="info">
        <p><strong>API Base URL:</strong> <code>{apiUrl}</code></p>
        <p>Navigate using the menu above to explore users, teams, activities, leaderboard, and workouts.</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <nav className="navbar">
        <div className="nav-container">
          <h2 className="logo">⭐ OctoFit</h2>
          <ul className="nav-menu">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/users">Users</Link></li>
            <li><Link to="/teams">Teams</Link></li>
            <li><Link to="/activities">Activities</Link></li>
            <li><Link to="/leaderboard">Leaderboard</Link></li>
            <li><Link to="/workouts">Workouts</Link></li>
          </ul>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/users" element={<Users />} />
          <Route path="/teams" element={<Teams />} />
          <Route path="/activities" element={<Activities />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
