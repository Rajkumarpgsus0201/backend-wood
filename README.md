# wood-backend
 # wood-backend

Production-oriented Node.js backend foundation using Express, MongoDB/Mongoose, Redis, JWT cookies, Socket.IO, and OpenAPI.

## Project overview

The backend follows `route -> middleware -> controller -> service -> repository -> model`. The initial core identity and access modules are User, Role, Permission, OTP, and AuditLog.

## Prerequisites

- Node.js 20+
- MongoDB 6+
- Redis 7+

## Installation

```bash
npm install
copy .env.example .env.development
```

Update the environment values before starting the application.

## Environment variables

See `.env.example` for the complete list. Important values include `MONGO_URI`, `REDIS_URL`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `CORS_ORIGINS`, and `PORT`.

## Folder structure

`src/configure` contains infrastructure configuration; `controllers`, `services`, `repositories`, and `models` implement the request flow; `middlewares`, `validators`, and `utils` provide reusable application behavior; `tests` contains automated tests.

## Run

```bash
npm run dev
npm start
npm test
npm run check
npm run lint
npm run seed
```

Swagger UI: `http://localhost:5000/api-docs`

Health checks: `http://localhost:5000/health` and `http://localhost:5000/api/v1/health`

## Deployment

Build or package the repository with production dependencies, provide secrets through the deployment platform, run MongoDB and Redis as managed or private services, set `NODE_ENV=production`, and start with `npm start`. Terminate TLS at the load balancer and configure its health probe to `/health`.

## Remaining TODOs

Add business-specific modules, production secret management, migrations/index review, distributed rate-limit storage, and an external OTP provider before go-live.
