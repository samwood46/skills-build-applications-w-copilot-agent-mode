import express, { Express, Request, Response } from 'express';
import dotenv from 'dotenv';
import './config/database';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 8000;

// Middleware
app.use(express.json());

// Basic route
app.get('/', (req: Request, res: Response) => {
  res.send({
    message: 'OctoFit Tracker Backend API',
    status: 'running',
    port: port,
  });
});

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(port, () => {
  console.log(`OctoFit Backend server is running on port ${port}`);
});
