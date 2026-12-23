
# Database Documentation

## 1. Database Overview

Project 3 uses MySQL 8.0 as its relational database management system.

The database is named `project3_db` and is connected to a Node.js and Express backend using the mysql2 library.

## 2. Database Schema

The project contains a `users` table.

| Column | Data Type | Constraints |
|---|---|---|
| id | INT | Primary Key, Auto Increment |
| name | VARCHAR(100) | NOT NULL |
| email | VARCHAR(150) | NOT NULL, UNIQUE |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP |

## 3. Database Connection

The application uses:
- Node.js
- Express.js
- MySQL 8.0
- mysql2/promise
- dotenv

A connection pool manages database connections efficiently.

Database credentials are stored in environment variables rather than hardcoded in application files.

## 4. CRUD Operations

| Operation | HTTP Method | SQL Command |
|---|---|---|
| Create | POST | INSERT |
| Read | GET | SELECT |
| Update | PUT | UPDATE |
| Delete | DELETE | DELETE |

## 5. Data Integrity

The database uses:
- PRIMARY KEY to uniquely identify users.
- NOT NULL to require names and email addresses.
- UNIQUE to prevent duplicate email addresses.
- AUTO_INCREMENT to generate user IDs.

## 6. SQL Injection Prevention

The application uses parameterized SQL queries with placeholders (?) instead of directly concatenating user input into SQL statements.

Example:

    SELECT * FROM users WHERE id = ?

This helps prevent SQL injection attacks.

## 7. Error Handling

The API handles invalid input, duplicate email addresses, missing records, and database errors using appropriate HTTP status codes.
