
# Project 3: Database Integration

## Overview

This project demonstrates database integration using Node.js, Express.js, and MySQL.

It implements a RESTful API that performs CRUD operations on user records while maintaining data integrity and protecting against SQL injection.

## Technologies Used

- Node.js
- Express.js
- MySQL 8.0
- mysql2
- dotenv
- REST API
- SQL

## Project Structure

    Project-03-Database-Integration/
    ├── src/
    │   ├── routes/
    │   │   └── users.js
    │   ├── db.js
    │   ├── server.js
    │   └── test-db.js
    ├── docs/
    │   ├── API.md
    │   ├── DATABASE.md
    │   └── schema.sql
    ├── .env.example
    ├── .gitignore
    ├── package.json
    └── package-lock.json

## Installation

1. Clone the repository.
2. Navigate to this project directory.
3. Install dependencies:

       npm install

4. Create a `.env` file using `.env.example` as a template.
5. Enter your local MySQL credentials.
6. Create the database and users table using `docs/schema.sql`.
7. Start the development server:

       npm run dev

## API Base URL

    http://localhost:3000

## Main Features

- MySQL database integration
- Connection pooling
- Complete CRUD operations
- Input validation
- Duplicate email protection
- Parameterized SQL queries
- Error handling
- Environment-based configuration

## Documentation

- [API Documentation](docs/API.md)
- [Database Documentation](docs/DATABASE.md)
- [Database Schema](docs/schema.sql)

## Security

Database credentials are stored in `.env`, which must not be committed to GitHub.

## Author

Fatima Gul
