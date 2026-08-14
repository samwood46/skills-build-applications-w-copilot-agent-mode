import { Router, Request, Response } from 'express';
import { Leaderboard } from '../models/Leaderboard';

const router = Router();

// GET /api/leaderboard - Get global leaderboard
router.get('/', async (req: Request, res: Response) => {
  try {
    const leaderboard = await Leaderboard.find().sort({ rank: 1 });
    res.json({ message: 'Get global leaderboard', data: leaderboard });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch leaderboard' });
  }
});

// GET /api/leaderboard/teams - Get team leaderboard
router.get('/teams', async (req: Request, res: Response) => {
  try {
    const teamLeaderboard = await Leaderboard.find().sort({ rank: 1 }).select('team rank');
    const groupedByTeam = teamLeaderboard.reduce((acc: any, entry) => {
      if (!acc[entry.team!]) {
        acc[entry.team!] = [];
      }
      acc[entry.team!].push(entry);
      return acc;
    }, {});
    res.json({ message: 'Get team leaderboard', data: groupedByTeam });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch team leaderboard' });
  }
});

// GET /api/leaderboard/users/:id - Get user rank
router.get('/users/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const entry = await Leaderboard.findOne({ userId: id });
    if (!entry) {
      return res.status(404).json({ error: 'User not found in leaderboard' });
    }
    res.json({ message: `Get rank for user ${id}`, data: entry });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user rank' });
  }
});

export default router;
