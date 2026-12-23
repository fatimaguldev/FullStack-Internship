
# Project 2: Backend API Development

**DecodeLabs Industrial Training Kit — Batch 2026**

## Overview
A RESTful backend API built using Node.js and Express.js. It demonstrates server-side logic, HTTP methods, JSON communication, request handling, and input validation.

## Technologies
- Node.js
- Express.js
- JavaScript
- REST API
- JSON

## Features
- GET endpoint to retrieve users.
- POST endpoint to create users.
- JSON request and response handling.
- Syntactic and semantic input validation.
- Appropriate HTTP status codes.
- Error handling for invalid and unknown requests.

## Installation

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Server URL:

http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/users | Retrieve all users |
| POST | /api/users | Create a new user |

## HTTP Status Codes

- 200 — OK
- 201 — Created
- 400 — Bad Request
- 404 — Not Found
- 500 — Internal Server Error

## Data Storage

The application currently uses in-memory storage. Data resets when the server restarts.

## Author
Fatima Gul

## Training
DecodeLabs — Full Stack Development
