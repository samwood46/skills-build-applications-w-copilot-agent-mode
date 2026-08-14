"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
require("./config/database");
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = process.env.PORT || 8000;
// Middleware
app.use(express_1.default.json());
// Basic route
app.get('/', (req, res) => {
    res.send({
        message: 'OctoFit Tracker Backend API',
        status: 'running',
        port: port,
    });
});
// Health check endpoint
app.get('/health', (req, res) => {
    res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});
// Start server
app.listen(port, () => {
    console.log(`OctoFit Backend server is running on port ${port}`);
});
//# sourceMappingURL=index.js.map