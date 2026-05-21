# Sanjo Backend

Node.js/Express backend for Sanjo Private Jets application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create .env file:
```bash
cp .env.example .env
```

3. Start development server:
```bash
npm run dev
```

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/jets` - Get available jets
- `POST /api/bookings` - Create booking

## Production

```bash
npm start
```
