// Mohamed Atef: Server Heart & Manager
// This file coordinates all parts of the backend and starts the server.

const express = require('express') // Express is the web framework skeleton
const cors = require('cors')       // CORS allows the frontend and backend to talk safely
const { initializeMongoDB } = require('./models/User') // Imports your database connection logic
const authRoutes = require('./routes/auth') // Imports Hassan's login/register routes

const app = express() // Create the "app" which is the actual server
const PORT = 5000     // Define the port where the server will "listen"

// Middleware: Functions that run before the request reaches the routes
app.use(cors({
  // Only allow our specific frontends to access this API
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}))

// JSON Parser: Automatically turns incoming text data into JavaScript objects (req.body)
app.use(express.json())

// Logger: Prints every request to the terminal so we can see what's happening
app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`)
  next() // Pass control to the next function
})

// Routes: Wiring up Hassan's authentication logic to the /api/auth path
app.use('/api/auth', authRoutes)

// Health check: A simple route to verify the server is alive
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', mode: 'db-connected' })
})

// The Launch Sequence: Connect to the Database THEN Start the Server
console.log('Connecting to MongoDB...')
initializeMongoDB().then(() => {
  // Only start listening if the database connection worked
  app.listen(PORT, () => {
    console.log(`\n✓ Server running on http://localhost:${PORT}`)
    console.log('✓ Connected to MongoDB Atlas\n')
  })
}).catch(err => {
  // If database fails, stop the whole system (Safety First!)
  console.error('Failed to connect to DB:', err.message)
  process.exit(1)
})
