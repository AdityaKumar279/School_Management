# School Management System API

A Node.js REST API for managing schools and calculating distances between user locations and schools using geographic coordinates.

## Project Overview

This backend service provides a School Management System that allows users to:
- Add new schools with their geographic locations
- Retrieve a list of all schools sorted by distance from a given location
- Calculate distances between coordinates using the Haversine formula

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js 4.18.4
- **Database**: MySQL 2
- **Environment Management**: dotenv
- **Development Tool**: Nodemon

## Project Structure

```
Backend/
├── config/
│   └── database.js          # MySQL connection pool configuration
├── controllers/
│   └── schoolController.js  # Business logic for school operations
├── routes/
│   └── schoolRoutes.js      # API route definitions
├── utils/
│   └── calculateDistance.js # Haversine formula for distance calculation
├── index.js                 # Main application entry point
├── package.json             # Project dependencies and scripts
├── database.sql             # Database schema
├── .env                     # Environment variables (not included in repo)
└── .gitignore              # Git ignore rules
```

## Installation

1. **Clone or navigate to the project directory**
   ```bash
   cd Backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a `.env` file** in the root directory with the following variables:
   ```
   PORT=3000
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=school_db
   DB_PORT=3306
   ```

4. **Set up the database**
   - Create a MySQL database: `school_db`
   - Import the database schema from `database.sql`
   ```bash
   mysql -u root -p school_db < database.sql
   ```

## Usage

### Development Mode
Start the server with hot-reload using Nodemon:
```bash
npm run dev
```

### Production Mode
Start the server:
```bash
npm start
```

The API will be running at `http://localhost:3000`

## API Endpoints

### 1. Add a School
**Endpoint**: `POST /api/addSchool`

**Request Body**:
```json
{
  "name": "Central High School",
  "address": "123 Main Street, City",
  "latitude": 40.7128,
  "longitude": -74.0060
}
```

**Response** (Success - 201):
```json
{
  "message": "School added successfully",
  "schoolId": 1
}
```

**Response** (Error - 400):
```json
{
  "error": "Name and address are required."
}
```

---

### 2. List Schools by Distance
**Endpoint**: `GET /api/listSchools?latitude=40.7128&longitude=-74.0060`

**Query Parameters**:
- `latitude` (required): User's latitude coordinate
- `longitude` (required): User's longitude coordinate

**Response** (Success - 200):
```json
{
  "schools": [
    {
      "id": 1,
      "name": "Central High School",
      "address": "123 Main Street, City",
      "latitude": 40.7128,
      "longitude": -74.0060,
      "distanceKm": 0.0
    },
    {
      "id": 2,
      "name": "North Academy",
      "address": "456 North Ave, City",
      "latitude": 40.7250,
      "longitude": -74.0050,
      "distanceKm": 13.567
    }
  ]
}
```

**Response** (Error - 400):
```json
{
  "error": "Latitude is required"
}
```

---

## Features

### Distance Calculation
- Uses the **Haversine formula** to calculate the great-circle distance between two geographic points
- Returns distance in kilometers
- Automatically sorts schools by proximity to the user's location

### Input Validation
- Validates that school name and address are provided
- Validates that latitude and longitude are valid numbers
- Handles edge cases for missing or malformed data

### Database Connection
- Implements MySQL connection pooling for optimized database access
- Supports up to 10 concurrent connections
- Automatic connection testing on startup

## Error Handling

The API returns appropriate HTTP status codes:
- `201 Created`: School successfully added
- `200 OK`: Schools successfully retrieved
- `400 Bad Request`: Invalid input or missing required parameters
- `500 Internal Server Error`: Database or server error

## Database Schema

The project uses a `schools` table with the following structure:
```sql
CREATE TABLE schools (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  address VARCHAR(255) NOT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL
);
```

## Development Notes

- The project uses ES6 modules (`type: "module"` in package.json)
- Implements async/await for asynchronous database operations
- Uses prepared statements to prevent SQL injection attacks
- Environment variables are loaded from `.env` file for configuration

## Future Enhancements

- Add school update and delete endpoints
- Implement filtering by school type or other criteria
- Add pagination for large datasets
- Implement user authentication and authorization
- Add API rate limiting and logging
- Create unit tests and integration tests

## License

This project is part of an assignment.
