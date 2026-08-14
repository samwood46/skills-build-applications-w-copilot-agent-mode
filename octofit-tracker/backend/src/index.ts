import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import './config/database';
import usersRouter from './routes/users';
import teamsRouter from './routes/teams';
import activitiesRouter from './routes/activities';
import leaderboardRouter from './routes/leaderboard';
import workoutsRouter from './routes/workouts';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 8000;

// Middleware
app.use(express.json());

// Get API URL based on environment
const getApiUrl = (): string => {
  const codespaceName = process.env.CODESPACE_NAME;
  if (codespaceName) {
    return `https://${codespaceName}-8000.preview.app.github.dev/api`;
  }
  const host = process.env.API_HOST || 'localhost';
  return `http://${host}:${port}/api`;
};

// Basic route
app.get('/', (req: Request, res: Response) => {
  res.send({
    message: 'OctoFit Tracker Backend API',
    status: 'running',
    port: port,
    apiUrl: getApiUrl(),
  });
});

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// API routes
app.use('/api/users', usersRouter);
app.use('/api/teams', teamsRouter);
app.use('/api/activities', activitiesRouter);
app.use('/api/leaderboard', leaderboardRouter);
app.use('/api/workouts', workoutsRouter);

// Start server
app.listen(port, () => {
  console.log(`OctoFit Backend server is running on port ${port}`);
  console.log(`API URL: ${getApiUrl()}`);
});
