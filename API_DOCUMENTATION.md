# SkyElite API Documentation

## Base URL

```
http://localhost:5000/api
```

## Authentication

Currently using mock authentication. In production, use JWT tokens in Authorization header:
```
Authorization: Bearer <token>
```

---

## Endpoints

### Health Check

#### Check Server Status
```
GET /api/health
```

**Response (200):**
```json
{
  "status": "OK",
  "message": "Sanjo Backend is running!"
}
```

---

## Flights

### Get All Flights
```
GET /api/flights
```

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "airline": "Sky Air",
      "departure": {
        "city": "New York",
        "code": "JFK",
        "time": "08:00",
        "date": "2026-06-20T00:00:00.000Z",
        "terminal": "A"
      },
      "arrival": {
        "city": "Los Angeles",
        "code": "LAX",
        "time": "12:30",
        "date": "2026-06-20T00:00:00.000Z",
        "terminal": "B"
      },
      "duration": "5h 30m",
      "stops": 0,
      "aircraft": "Boeing 787",
      "price": 299,
      "originalPrice": 399,
      "available_seats": 12,
      "amenities": ["WiFi", "Meals", "Entertainment"],
      "rating": 4.5,
      "image": "https://..."
    }
  ]
}
```

### Get Flight by ID
```
GET /api/flights/:id
```

**Parameters:**
- `id` (string) - Flight ID

**Response (200):**
```json
{
  "success": true,
  "data": { /* flight object */ }
}
```

### Search Flights
```
POST /api/flights/search
```

**Request Body:**
```json
{
  "departure": "New York",
  "arrival": "Los Angeles",
  "departureDate": "2026-06-20",
  "passengers": {
    "adults": 1,
    "children": 0,
    "infants": 0
  },
  "cabinClass": "economy"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": [ /* array of flights */ ],
  "message": "Found 3 flights"
}
```

**Response (400):**
```json
{
  "success": false,
  "message": "Missing required search parameters"
}
```

### Get Popular Flights
```
GET /api/flights/popular
```

**Response (200):**
```json
{
  "success": true,
  "data": [ /* array of 3 popular flights */ ]
}
```

---

## Bookings

### Create Booking
```
POST /api/bookings
```

**Request Body:**
```json
{
  "flightId": "1",
  "userId": "user1",
  "passengers": [
    {
      "firstName": "John",
      "lastName": "Doe",
      "email": "john@example.com",
      "phone": "+1 (555) 000-0000",
      "dateOfBirth": "1990-01-01",
      "nationality": "USA",
      "passportNumber": "A12345678",
      "gender": "male",
      "type": "adult"
    }
  ],
  "totalPrice": 299
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "Booking created successfully",
  "data": {
    "id": "BOOK1234567890",
    "bookingReference": "SKY1234567890",
    "flightId": "1",
    "userId": "user1",
    "passengers": [ /* array */ ],
    "totalPrice": 299,
    "status": "confirmed",
    "createdAt": "2026-05-21T10:30:00Z",
    "departureDate": "2026-06-20T00:00:00Z",
    "tripType": "oneway"
  }
}
```

**Response (400):**
```json
{
  "success": false,
  "message": "Missing required booking information"
}
```

### Get Booking by ID
```
GET /api/bookings/:id
```

**Parameters:**
- `id` (string) - Booking ID

**Response (200):**
```json
{
  "success": true,
  "data": { /* booking object */ }
}
```

### Get User Bookings
```
GET /api/bookings/user/:userId
```

**Parameters:**
- `userId` (string) - User ID

**Response (200):**
```json
{
  "success": true,
  "data": [ /* array of user's bookings */ ]
}
```

### Update Booking
```
PATCH /api/bookings/:id
```

**Parameters:**
- `id` (string) - Booking ID

**Request Body:**
```json
{
  "status": "cancelled",
  "specialRequests": "Window seat preferred"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": { /* updated booking */ }
}
```

### Cancel Booking
```
POST /api/bookings/:id/cancel
```

**Parameters:**
- `id` (string) - Booking ID

**Response (200):**
```json
{
  "success": true,
  "message": "Booking cancelled",
  "data": {
    "id": "BOOK1234567890",
    "status": "cancelled"
  }
}
```

---

## Users

### Register User
```
POST /api/users/register
```

**Request Body:**
```json
{
  "email": "newuser@example.com",
  "password": "securePassword123",
  "name": "John Doe"
}
```

**Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "user1234567890",
    "email": "newuser@example.com",
    "name": "John Doe"
  }
}
```

**Response (400):**
```json
{
  "success": false,
  "message": "Email already registered"
}
```

### Login User
```
POST /api/users/login
```

**Request Body:**
```json
{
  "email": "demo@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "id": "user1",
    "email": "demo@example.com",
    "name": "John Doe",
    "token": "mock-token-1234567890"
  }
}
```

**Response (401):**
```json
{
  "success": false,
  "message": "Invalid credentials"
}
```

### Get User Profile
```
GET /api/users/:id
```

**Parameters:**
- `id` (string) - User ID

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "user1",
    "email": "john@example.com",
    "name": "John Doe"
  }
}
```

### Update User Profile
```
PATCH /api/users/:id
```

**Parameters:**
- `id` (string) - User ID

**Request Body:**
```json
{
  "name": "John Smith",
  "phone": "+1 (555) 123-4567"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "user1",
    "email": "john@example.com",
    "name": "John Smith"
  }
}
```

---

## Payments

### Process Payment
```
POST /api/payments
```

**Request Body:**
```json
{
  "bookingId": "BOOK1234567890",
  "cardNumber": "4111111111111111",
  "amount": 299,
  "currency": "USD"
}
```

**Response (200):**
```json
{
  "success": true,
  "message": "Payment processed successfully",
  "data": {
    "id": "PAY1234567890",
    "bookingId": "BOOK1234567890",
    "amount": 299,
    "status": "completed",
    "transactionId": "TXN1234567890",
    "createdAt": "2026-05-21T10:30:00Z"
  }
}
```

### Verify Payment
```
GET /api/payments/:transactionId/verify
```

**Parameters:**
- `transactionId` (string) - Transaction ID

**Response (200):**
```json
{
  "success": true,
  "data": {
    "transactionId": "TXN1234567890",
    "status": "verified"
  }
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "success": false,
  "message": "Missing required fields",
  "error": "Description of what went wrong"
}
```

### 401 Unauthorized
```json
{
  "success": false,
  "message": "Invalid credentials",
  "error": "Authentication failed"
}
```

### 404 Not Found
```json
{
  "success": false,
  "message": "Resource not found",
  "error": "The requested resource does not exist"
}
```

### 500 Internal Server Error
```json
{
  "success": false,
  "message": "Internal server error",
  "error": "Error description"
}
```

---

## Testing with cURL

### Get All Flights
```bash
curl http://localhost:5000/api/flights
```

### Search Flights
```bash
curl -X POST http://localhost:5000/api/flights/search \
  -H "Content-Type: application/json" \
  -d '{
    "departure": "New York",
    "arrival": "Los Angeles",
    "departureDate": "2026-06-20",
    "passengers": {"adults": 1, "children": 0, "infants": 0},
    "cabinClass": "economy"
  }'
```

### Register User
```bash
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "newuser@example.com",
    "password": "password123",
    "name": "John Doe"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "demo@example.com",
    "password": "password123"
  }'
```

### Create Booking
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "flightId": "1",
    "userId": "user1",
    "passengers": [
      {
        "firstName": "John",
        "lastName": "Doe",
        "email": "john@example.com",
        "phone": "+1 (555) 000-0000",
        "dateOfBirth": "1990-01-01",
        "nationality": "USA",
        "passportNumber": "A12345678",
        "gender": "male",
        "type": "adult"
      }
    ],
    "totalPrice": 299
  }'
```

---

## Demo Credentials

```
Email: demo@example.com
Password: password123
```

---

## Notes

- All timestamps are in ISO 8601 format
- Prices are in USD
- Mock data is used for demonstration
- For production, implement:
  - Database persistence
  - JWT authentication
  - Real payment processing
  - Email notifications
  - Rate limiting
  - Request validation

---

Last Updated: May 21, 2026
