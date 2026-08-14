"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const User_1 = require("../models/User");
const Team_1 = require("../models/Team");
const Activity_1 = require("../models/Activity");
const Workout_1 = require("../models/Workout");
const Leaderboard_1 = require("../models/Leaderboard");
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Connected to octofit_db');
        // Clear existing data
        await User_1.User.deleteMany({});
        await Team_1.Team.deleteMany({});
        await Activity_1.Activity.deleteMany({});
        await Workout_1.Workout.deleteMany({});
        await Leaderboard_1.Leaderboard.deleteMany({});
        // Seed Teams
        const teams = await Team_1.Team.insertMany([
            {
                name: 'Fitness Warriors',
                description: 'The ultimate fitness team',
                icon: '⚔️',
                members: [],
                totalPoints: 0,
            },
            {
                name: 'Cardio Kings',
                description: 'Cardio enthusiasts',
                icon: '❤️',
                members: [],
                totalPoints: 0,
            },
            {
                name: 'Strength Squad',
                description: 'Building strength together',
                icon: '💪',
                members: [],
                totalPoints: 0,
            },
            {
                name: 'Yoga Zen',
                description: 'Balance and flexibility',
                icon: '🧘',
                members: [],
                totalPoints: 0,
            },
        ]);
        console.log(`✓ Created ${teams.length} teams`);
        // Seed Users
        const users = await User_1.User.insertMany([
            {
                username: 'alex_runner',
                email: 'alex@example.com',
                firstName: 'Alex',
                lastName: 'Johnson',
                bio: 'Marathon runner and fitness enthusiast',
                team: teams[0]._id.toString(),
                points: 2500,
            },
            {
                username: 'sam_cyclist',
                email: 'sam@example.com',
                firstName: 'Sam',
                lastName: 'Williams',
                bio: 'Cycling and cardio lover',
                team: teams[1]._id.toString(),
                points: 2200,
            },
            {
                username: 'jordan_lifter',
                email: 'jordan@example.com',
                firstName: 'Jordan',
                lastName: 'Davis',
                bio: 'Strength training expert',
                team: teams[2]._id.toString(),
                points: 1800,
            },
            {
                username: 'taylor_yogi',
                email: 'taylor@example.com',
                firstName: 'Taylor',
                lastName: 'Brown',
                bio: 'Yoga and mindfulness instructor',
                team: teams[3]._id.toString(),
                points: 1500,
            },
            {
                username: 'casey_mixed',
                email: 'casey@example.com',
                firstName: 'Casey',
                lastName: 'Miller',
                bio: 'All-around fitness enthusiast',
                team: teams[0]._id.toString(),
                points: 2100,
            },
        ]);
        console.log(`✓ Created ${users.length} users`);
        // Update teams with members
        await Team_1.Team.updateOne({ _id: teams[0]._id }, { members: [users[0]._id.toString(), users[4]._id.toString()], totalPoints: users[0].points + users[4].points });
        await Team_1.Team.updateOne({ _id: teams[1]._id }, { members: [users[1]._id.toString()], totalPoints: users[1].points });
        await Team_1.Team.updateOne({ _id: teams[2]._id }, { members: [users[2]._id.toString()], totalPoints: users[2].points });
        await Team_1.Team.updateOne({ _id: teams[3]._id }, { members: [users[3]._id.toString()], totalPoints: users[3].points });
        // Seed Activities
        const activities = await Activity_1.Activity.insertMany([
            {
                userId: users[0]._id.toString(),
                type: 'Running',
                duration: 45,
                distance: 8.5,
                calories: 650,
                intensity: 'high',
                pointsEarned: 500,
                description: '8.5km morning run at moderate pace',
                date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
            },
            {
                userId: users[0]._id.toString(),
                type: 'Running',
                duration: 30,
                distance: 5.2,
                calories: 400,
                intensity: 'medium',
                pointsEarned: 300,
                description: 'Evening jog',
                date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
            },
            {
                userId: users[1]._id.toString(),
                type: 'Cycling',
                duration: 60,
                distance: 25.3,
                calories: 550,
                intensity: 'high',
                pointsEarned: 450,
                description: 'Long distance cycling session',
                date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
            },
            {
                userId: users[2]._id.toString(),
                type: 'Weight Training',
                duration: 90,
                calories: 650,
                intensity: 'high',
                pointsEarned: 600,
                description: 'Full body workout',
                date: new Date(),
            },
            {
                userId: users[3]._id.toString(),
                type: 'Yoga',
                duration: 60,
                calories: 200,
                intensity: 'low',
                pointsEarned: 200,
                description: 'Relaxing evening yoga session',
                date: new Date(),
            },
            {
                userId: users[4]._id.toString(),
                type: 'Swimming',
                duration: 45,
                distance: 2.0,
                calories: 450,
                intensity: 'medium',
                pointsEarned: 350,
                description: '2km swim workout',
                date: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
            },
        ]);
        console.log(`✓ Created ${activities.length} activities`);
        // Seed Workouts
        const workouts = await Workout_1.Workout.insertMany([
            {
                title: 'Morning Jog',
                description: 'A refreshing morning run to start the day',
                type: 'Running',
                difficulty: 'beginner',
                duration: 30,
                calories: 300,
                exercises: ['Warm-up jog', 'Steady pace running', 'Cool down walk'],
                recommendedFor: ['cardio'],
            },
            {
                title: 'Full Body Strength',
                description: 'Complete full body workout targeting all major muscle groups',
                type: 'Weight Training',
                difficulty: 'intermediate',
                duration: 60,
                calories: 450,
                exercises: ['Squats', 'Bench Press', 'Deadlifts', 'Rows', 'Pull-ups'],
                recommendedFor: ['strength'],
            },
            {
                title: 'Vinyasa Yoga Flow',
                description: 'Dynamic yoga flow sequence for flexibility and balance',
                type: 'Yoga',
                difficulty: 'intermediate',
                duration: 45,
                calories: 150,
                exercises: ['Sun salutations', 'Standing poses', 'Balance poses', 'Savasana'],
                recommendedFor: ['flexibility', 'mindfulness'],
            },
            {
                title: 'HIIT Cardio Blast',
                description: 'High-intensity interval training for maximum calorie burn',
                type: 'Cardio',
                difficulty: 'advanced',
                duration: 30,
                calories: 400,
                exercises: ['Burpees', 'Mountain climbers', 'Jump squats', 'High knees'],
                recommendedFor: ['cardio', 'endurance'],
            },
            {
                title: 'Cycling Tour',
                description: 'Long distance cycling for endurance building',
                type: 'Cycling',
                difficulty: 'intermediate',
                duration: 60,
                calories: 500,
                exercises: ['Warm-up', 'Steady climbing', 'Fast descents', 'Cool down'],
                recommendedFor: ['cardio', 'endurance'],
            },
        ]);
        console.log(`✓ Created ${workouts.length} workouts`);
        // Seed Leaderboard
        const leaderboardEntries = await Leaderboard_1.Leaderboard.insertMany([
            {
                userId: users[0]._id.toString(),
                username: users[0].username,
                points: users[0].points,
                rank: 1,
                team: teams[0].name,
            },
            {
                userId: users[1]._id.toString(),
                username: users[1].username,
                points: users[1].points,
                rank: 2,
                team: teams[1].name,
            },
            {
                userId: users[4]._id.toString(),
                username: users[4].username,
                points: users[4].points,
                rank: 3,
                team: teams[0].name,
            },
            {
                userId: users[2]._id.toString(),
                username: users[2].username,
                points: users[2].points,
                rank: 4,
                team: teams[2].name,
            },
            {
                userId: users[3]._id.toString(),
                username: users[3].username,
                points: users[3].points,
                rank: 5,
                team: teams[3].name,
            },
        ]);
        console.log(`✓ Created ${leaderboardEntries.length} leaderboard entries`);
        console.log('\n✅ Database seeding complete');
        console.log(`Total: ${users.length} users, ${teams.length} teams, ${activities.length} activities, ${workouts.length} workouts`);
        await mongoose_1.default.disconnect();
    }
    catch (error) {
        console.error('❌ Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
//# sourceMappingURL=seed.js.map