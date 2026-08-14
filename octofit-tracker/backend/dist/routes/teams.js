"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const Team_1 = require("../models/Team");
const router = (0, express_1.Router)();
// GET /api/teams - List all teams
router.get('/', async (req, res) => {
    try {
        const teams = await Team_1.Team.find();
        res.json({ message: 'List all teams', data: teams });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch teams' });
    }
});
// GET /api/teams/:id - Get team by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const team = await Team_1.Team.findById(id);
        if (!team) {
            return res.status(404).json({ error: 'Team not found' });
        }
        res.json({ message: `Get team ${id}`, data: team });
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to fetch team' });
    }
});
// POST /api/teams - Create new team
router.post('/', async (req, res) => {
    try {
        const newTeam = new Team_1.Team(req.body);
        const savedTeam = await newTeam.save();
        res.status(201).json({ message: 'Create new team', data: savedTeam });
    }
    catch (error) {
        res.status(400).json({ error: 'Failed to create team' });
    }
});
// PUT /api/teams/:id - Update team
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updatedTeam = await Team_1.Team.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedTeam) {
            return res.status(404).json({ error: 'Team not found' });
        }
        res.json({ message: `Update team ${id}`, data: updatedTeam });
    }
    catch (error) {
        res.status(400).json({ error: 'Failed to update team' });
    }
});
// DELETE /api/teams/:id - Delete team
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deletedTeam = await Team_1.Team.findByIdAndDelete(id);
        if (!deletedTeam) {
            return res.status(404).json({ error: 'Team not found' });
        }
        res.status(204).send();
    }
    catch (error) {
        res.status(500).json({ error: 'Failed to delete team' });
    }
});
exports.default = router;
//# sourceMappingURL=teams.js.map