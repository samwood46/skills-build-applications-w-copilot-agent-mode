"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Leaderboard_1 = require("../models/Leaderboard");
const router = (0, express_1.Router)();
// GET /api/leaderboard - Get global leaderboard
router.get('/', async (req, res) => {
    try {
        const leaderboard = await Leaderboard_1.Leaderboard.find().sort({ rank: 1 });
        res.json({ message: 'Get global leaderboard', data: leaderboard });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch leaderboard' });
    }
});
// GET /api/leaderboard/teams - Get team leaderboard
router.get('/teams', async (req, res) => {
    try {
        const teamLeaderboard = await Leaderboard_1.Leaderboard.find().sort({ rank: 1 }).select('team rank');
        const groupedByTeam = teamLeaderboard.reduce((acc, entry) => {
            if (!acc[entry.team]) {
                acc[entry.team] = [];
            }
            acc[entry.team].push(entry);
            return acc;
        }, {});
        res.json({ message: 'Get team leaderboard', data: groupedByTeam });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch team leaderboard' });
    }
});
// GET /api/leaderboard/users/:id - Get user rank
router.get('/users/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const entry = await Leaderboard_1.Leaderboard.findOne({ userId: id });
        if (!entry) {
            return res.status(404).json({ error: 'User not found in leaderboard' });
        }
        res.json({ message: `Get rank for user ${id}`, data: entry });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch user rank' });
    }
});
exports.default = router;
//# sourceMappingURL=leaderboard.js.map