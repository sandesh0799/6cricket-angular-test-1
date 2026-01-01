# Deadline API Server

Node.js Express server providing the `/api/deadline` endpoint for the Angular countdown component.

## Setup

1. Install dependencies:
```bash
cd server
npm install
```

2. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000`

## API Endpoints

### GET /api/deadline

Returns the number of seconds left until a constant deadline date.

**Response:**
```json
{
  "secondsLeft": 2592000
}
```

### GET /health

Health check endpoint.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## Configuration

- **Port**: Default is 3000. Set `PORT` environment variable to change.
- **CORS**: Configured to allow requests from `http://localhost:4200` (Angular dev server)

## Notes

- The deadline date is calculated once when the server starts (30 days from server initialization)
- The deadline date never changes after the server is started
- The server must be running for the Angular app to fetch deadline data

