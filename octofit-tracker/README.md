# OctoFit Tracker - Multi-Tier Application

A modern fitness tracking application built with React 19 (Vite) frontend and Node.js/Express TypeScript backend.

## Architecture

- **Frontend**: React 19 + Vite (Port: 5173)
- **Backend**: Node.js + Express + TypeScript (Port: 8000)
- **Database**: MongoDB (Port: 27017)

## Project Structure

```
octofit-tracker/
├── frontend/          # React 19 + Vite application
│   ├── src/
│   ├── vite.config.js
│   └── package.json
├── backend/           # Node.js + Express + TypeScript API
│   ├── src/
│   │   ├── config/
│   │   │   └── database.ts
│   │   └── index.ts
│   ├── tsconfig.json
│   ├── .env
│   └── package.json
```

## Getting Started

### Prerequisites
- Node.js 18+
- MongoDB running locally on port 27017

### Frontend Setup

```bash
cd octofit-tracker/frontend
npm install
npm run dev
```

Frontend will be available at: `http://localhost:5173`

### Backend Setup

```bash
cd octofit-tracker/backend
npm install
npm run dev
```

Backend will be available at: `http://localhost:8000`

### Production Build

**Frontend:**
```bash
cd octofit-tracker/frontend
npm run build
```

**Backend:**
```bash
cd octofit-tracker/backend
npm run build
npm start
```

## Dependencies

### Frontend
- React 19
- Vite 8.2.1
- Oxlint (linter)

### Backend
- Express (web framework)
- TypeScript (language)
- Mongoose (MongoDB ODM)
- dotenv (environment variables)
- ts-node (TypeScript execution)

## API Endpoints

- `GET /` - API status
- `GET /health` - Health check

## Environment Configuration

Backend uses `.env` file with the following variables:
- `MONGODB_URI` - MongoDB connection string (default: mongodb://localhost:27017/octofit)
- `PORT` - API server port (default: 8000)
- `NODE_ENV` - Environment mode (development/production)

## MongoDB Setup

Ensure MongoDB is running on `localhost:27017`. To start MongoDB locally:

```bash
# Using docker
docker run -d -p 27017:27017 mongo:latest

# Or if MongoDB is installed locally
mongod
```

## Development Workflow

1. Start MongoDB
2. Start Backend: `cd backend && npm run dev`
3. Start Frontend: `cd frontend && npm run dev`
4. Open browser to `http://localhost:5173`

---

Built with modern web technologies for scalability and maintainability.
