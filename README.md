# AI-powered API Failure Detection Backend

This repository contains the backend scaffold for the hackathon project.
It is designed for a clean, scalable Node.js stack with Express, MongoDB, Groq, and WebSockets.

## Structure

- `src/api/` - request handling, routes, controllers, validators, middleware
- `src/services/` - core domain services for logs, AI analysis, recommendations, alerts, websocket, Groq integration
- `src/models/` - MongoDB schemas and models
- `src/jobs/` - background workers and scheduled processing
- `src/config/` - environment configuration and service settings
- `src/db/` - database connection and retry logic
- `src/events/` - internal event bus and publisher/subscriber abstractions
- `src/utils/` - shared helper utilities

## Getting Started

1. Copy `.env.example` to `.env`
2. Install dependencies: `npm install`
3. Start the server: `npm run dev`

## Notes

This scaffold includes folder structure and setup planning only. Implementation details are left for development.
