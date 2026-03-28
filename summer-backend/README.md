
# Summer Backend

Backend API for the **Summer** web application by Concapps. Handles contact form submissions and stores them in MongoDB.

## Tech Stack

- **Node.js** with **Express.js**
- **MongoDB** with **Mongoose** ODM
- **dotenv** for environment variables
- **CORS** enabled for cross-origin requests

## Prerequisites

Before you start, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally, **or** a MongoDB Atlas connection string

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd summer-backend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example file and edit it:

```bash
cp .env.example .env
```

Open `.env` and set your values:

```
PORT=5000
MONGO_URI=mongodb://localhost:27017/summerdb
```

| Variable    | Default                                  | Description                    |
| ----------- | ---------------------------------------- | ------------------------------ |
| `PORT`      | `5000`                                   | Port the server runs on        |
| `MONGO_URI` | `mongodb://localhost:27017/summerdb`      | MongoDB connection string      |

### 4. Start MongoDB

Make sure MongoDB is running on your machine. If installed locally:

```bash
mongod
```

Or use [MongoDB Compass](https://www.mongodb.com/products/compass) or a cloud-hosted MongoDB Atlas cluster.

### 5. Run the server

**Development** (auto-restarts on file changes):

```bash
npm run dev
```

**Production**:

```bash
npm start
```

The server will start at `http://localhost:5000` (or the port you set in `.env`).

## API Endpoints

### Submit a contact form

```
POST /api/contact
```

**Request body** (JSON):

```json
{
  "firstName": "John",
  "email": "john@example.com",
  "message": "Hello, I'd like to learn more about your services."
}
```

All three fields are **required**.

**Success response** (201):

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "firstName": "John",
    "email": "john@example.com",
    "message": "Hello, I'd like to learn more about your services.",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

### Get all contact submissions

```
GET /api/contacts
```

**Success response** (200):

```json
{
  "success": true,
  "data": [
    {
      "_id": "...",
      "firstName": "John",
      "email": "john@example.com",
      "message": "Hello!",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
  ]
}
```

Results are sorted by newest first.

## Project Structure

```
summer-backend/
├── models/
│   └── Contact.js       # Mongoose schema for contact submissions
├── server.js            # Express app setup, routes, and MongoDB connection
├── .env                 # Environment variables (not committed to git)
├── .env.example         # Template for environment variables
├── package.json         # Dependencies and scripts
└── .gitignore           # Git ignore rules
```

## Connecting with the Frontend

The frontend (Summer-main) sends contact form data to `http://localhost:5000/api/contact`. Make sure this backend is running before using the contact form on the frontend.
