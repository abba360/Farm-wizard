# Farm Wizard API

An Express-based backend for a farming game with user authentication, crop lifecycle management, reward tracking, and scheduled background processing.

## Architecture Overview

- Services:
  - `auth`: user registration, login, JWT issuance
  - `farming logic`: planting, growth state, harvest validation
  - `rewards`: reward transaction logging and distribution
- Database schema:
  - `users`
  - `crop_types`
  - `crop_instances`
  - `transactions`

## Project structure

```text
farm-wizard-backend/
│
├── src/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── services/
│   ├── jobs/
│   ├── utils/
│   ├── config/
│   └── app.js
│
├── package.json
├── .env
└── README.md
```

  - `crop_types`
  - `crop_instances`
  - `transactions`
- Background scheduler:
  - uses `node-cron` for crop growth updates and reward distribution

## Architecture Diagram

```mermaid
flowchart TD
    Client[Client App]

    subgraph API[Express API]
        A[Auth Routes]
        B[Farm Routes]
        C[Job Scheduler]
        D[Database Layer]
    end

    Client -->|POST /register, /login| A
    Client -->|POST /plant| B
    Client -->|GET /farm-status| B
    Client -->|POST /harvest| B
    Client -->|GET /rewards| B

    C -->|cron job| D
    A --> D
    B --> D

    D -->|SQLite| FileSystem[Data File]
```

## Endpoints

- `POST /auth/register`
- `POST /auth/login`
- `POST /plant`
- `GET /farm-status`
- `POST /harvest`
- `GET /rewards`

## Getting Started

1. Copy `.env.example` to `.env` and fill in values.
2. Install dependencies:
   - `npm install`
3. Start the app:
   - `npm start`

## API Documentation

Once the server is running, you can access the interactive API documentation at:
- **Swagger UI**: http://localhost:4001/api-docs

The Swagger documentation provides:
- Interactive endpoint testing
- Request/response schemas
- Authentication examples
- Complete API reference

## Notes

- Crop lifecycle is enforced server-side.
- Harvest is only allowed after crop maturity.
- Scheduled tasks process crop readiness and distribute bonus rewards automatically.
