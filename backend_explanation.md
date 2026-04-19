# Backend Documentation & Assignment

This document outlines the backend structure of **The Readers** application, divided between the two core backend developers: **Mohamed Atef** and **Hassan**.

---

## 🛠️ Mohamed Atef: Core Infrastructure & Data Models
Assignment: `server.js`, `models/User.js`, `models/cart.js`

### 1. `server.js` (The Engine)
This is the entry point of the server. It handles the initial setup and ensures the server stays alive.
- **Lines 1-7**: Imports necessary modules (Express, CORS, MongoDB config) and defines the port (5000).
- **Lines 10-14**: Configures **CORS** (Cross-Origin Resource Sharing) to allow the React frontend to communicate with the server.
- **Line 24**: Mounts the Authentication routes under `/api/auth`.
- **Lines 34-42**: The critical connection logic—it waits for MongoDB to connect *before* starting the Express server, ensuring no requests fail due to missing DB connection.

### 2. `models/User.js` (The Blueprint)
Defines how user data is stored in MongoDB.
- **User Schema**: Defines fields like `name`, `email`, and `password`.
- **initializeMongoDB()**: A helper function that handles the connection string and Atlas setup.
- **Exporting Model**: Makes the `User` object available to other files for querying.

---

## 🔐 Hassan: API Logic & Middleware Security
Assignment: `routes/auth.js`, `middleware/auth.js`

### 1. `routes/auth.js` (The Routers)
This is where the actual "features" of authentication live.
- **Register (/register)**: 
  - Checks if a user already exists.
  - Hashes the password for security (usually via bcrypt).
  - Saves the new user to the database.
- **Login (/login)**: 
  - Verifies the email exists.
  - Compares provided password with the hashed password in the DB.
  - Generates a **JWT** (JSON Web Token) to keep the user sessions active.

### 2. `middleware/auth.js` (The Gatekeeper)
This code acts as a layer of security between the user and certain API endpoints.
- **Token Verification**: Extracts the token from the request headers.
- **Validation**: Checks if the token is valid and not expired.
- **Auth Access**: Only allows requests to proceed to the database if the token is 100% verified.
