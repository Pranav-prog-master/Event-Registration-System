# Event Registration System API

A RESTful API built with Node.js, Express, and MongoDB for managing events and user registrations. Users can create events, register for them, view their registrations, and cancel them.

---

## Tech Stack

- **Node.js** — JavaScript runtime
- **Express.js** — Web framework
- **MongoDB** — NoSQL database
- **Mongoose** — MongoDB object modeling
- **dotenv** — Environment variable management
- **nodemon** — Auto-restart during development

---

## Folder Structure

```
Event Registration System/
├── server.js                         # Entry point
├── .env                              # Environment variables
├── .gitignore                        # Git ignored files
├── config/
│   └── db.js                         # MongoDB connection
├── model/
│   ├── Event.js                      # Event schema & validation
│   └── Registration.js               # Registration schema & validation
├── controller/
│   ├── eventController.js            # Event business logic
│   └── registrationController.js     # Registration business logic
├── routes/
│   ├── eventRoutes.js                # Event endpoints
│   └── registrationRoutes.js         # Registration endpoints
└── middleware/
    └── errorHandler.js               # Global error handler
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/try/download/community) running locally

### Installation

1. Clone the repository and navigate to the project folder:
```bash
cd "Event Registration System"
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/eventSystem
```

4. Start MongoDB locally:
```bash
mongod
```

5. Run the server:
```bash
# Production
npm start

# Development (auto-restart)
npm run dev
```

Server runs on: `http://localhost:5000`

---

## Environment Variables

| Variable    | Description               | Default                                    |
|-------------|---------------------------|--------------------------------------------|
| `PORT`      | Port the server runs on   | `5000`                                     |
| `MONGO_URI` | MongoDB connection string | `mongodb://localhost:27017/eventSystem`    |

---

## API Endpoints

### Events `/events`

| Method   | Endpoint        | Description          | Body                                          |
|----------|-----------------|----------------------|-----------------------------------------------|
| `GET`    | `/events`       | Get all events       | —                                             |
| `POST`   | `/events`       | Create a new event   | `{ title, description?, date, location }`     |
| `GET`    | `/events/:id`   | Get event by ID      | —                                             |
| `PUT`    | `/events/:id`   | Update an event      | `{ title?, description?, date?, location? }`  |
| `DELETE` | `/events/:id`   | Delete an event      | —                                             |

### Registrations `/registrations`

| Method   | Endpoint                          | Description                      | Body                                    |
|----------|-----------------------------------|----------------------------------|-----------------------------------------|
| `POST`   | `/registrations`                  | Register a user for an event     | `{ userName, userEmail, eventId }`      |
| `GET`    | `/registrations/:userEmail`       | Get all registrations by email   | —                                       |
| `DELETE` | `/registrations/:id`              | Cancel a registration            | —                                       |

---

## Data Validation

### Event Model
- `title` — required, trimmed, 3–100 characters
- `description` — optional, trimmed, max 500 characters
- `date` — required, must be a future date
- `location` — required, trimmed, 3–200 characters

### Registration Model
- `userName` — required, trimmed, 2–50 characters
- `userEmail` — required, trimmed, lowercased, must be a valid email format
- `eventId` — required, must reference a valid Event
- Compound unique index on `{ userEmail, eventId }` — prevents the same user from registering for the same event twice

---

## How It Works

1. Create an event using `POST /events` with title, date and location
2. Register a user for that event using `POST /registrations` with the event's `_id`
3. View all registrations for a user using `GET /registrations/:userEmail`
4. Cancel a registration using `DELETE /registrations/:id` — this removes the registration record
5. Update or delete events using `PUT /events/:id` or `DELETE /events/:id`

---

## Error Handling

All errors are handled centrally via `middleware/errorHandler.js`:

| Error Type            | Status Code | Description                              |
|-----------------------|-------------|------------------------------------------|
| `CastError`           | `400`       | Invalid MongoDB ObjectId format          |
| `ValidationError`     | `400`       | Mongoose schema validation failed        |
| Duplicate key `11000` | `400`       | User already registered for this event   |
| Generic errors        | `500`       | Internal server error                    |

---

## Example Requests

### Create an Event
```bash
curl -X POST http://localhost:5000/events \
  -H "Content-Type: application/json" \
  -d '{"title": "Tech Conference", "description": "Annual tech event", "date": "2025-12-01T10:00:00Z", "location": "New York"}'
```

Response:
```json
{
  "_id": "64f0e0a04bc1ddcdfe175f36",
  "title": "Tech Conference",
  "description": "Annual tech event",
  "date": "2025-12-01T10:00:00.000Z",
  "location": "New York",
  "createdAt": "2025-07-01T10:00:00.000Z",
  "updatedAt": "2025-07-01T10:00:00.000Z"
}
```

### Register for an Event
```bash
curl -X POST http://localhost:5000/registrations \
  -H "Content-Type: application/json" \
  -d '{"userName": "John", "userEmail": "john@example.com", "eventId": "64f0e0a04bc1ddcdfe175f36"}'
```

Response:
```json
{
  "_id": "64f0e0a04bc1ddcdfe175f99",
  "userName": "John",
  "userEmail": "john@example.com",
  "eventId": "64f0e0a04bc1ddcdfe175f36",
  "createdAt": "2025-07-01T10:05:00.000Z"
}
```

### Get Registrations by Email
```bash
curl http://localhost:5000/registrations/john@example.com
```

### Cancel a Registration
```bash
curl -X DELETE http://localhost:5000/registrations/64f0e0a04bc1ddcdfe175f99
```

### Get All Events
```bash
curl http://localhost:5000/events
```

---

## Error Responses

| Status Code | Description                                        |
|-------------|----------------------------------------------------|
| `400`       | Missing required fields or invalid data format     |
| `400`       | User already registered for the same event         |
| `404`       | Event or registration not found                    |
| `500`       | Internal server error                              |

