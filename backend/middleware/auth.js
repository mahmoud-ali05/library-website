// Hassan: The Security Guard (Middleware)
// This file manages JWT tokens to secure our API routes.

const jwt = require('jsonwebtoken') // The standard library for secure tokens

// The secret key used to "sign" tokens so they can't be faked
const JWT_SECRET = process.env.JWT_SECRET || 'your_super_secret_jwt_key_change_in_production'

// verifyToken: The bouncer that checks the user's "Pass" (JWT)
const verifyToken = (req, res, next) => {
  // Extract the token from the "Authorization" header (format: "Bearer <token>")
  const token = req.headers.authorization?.split(' ')[1]

  if (!token) {
    return res.status(401).json({ error: 'No token provided' })
  }

  try {
    // Check if the token is valid using our secret key
    const decoded = jwt.verify(token, JWT_SECRET)
    req.userId = decoded.userId // Attach the user's ID to the request for later use
    next() // Let the request proceed to the next function
  } catch (err) {
    // If the token is fake or expired, block the request
    res.status(401).json({ error: 'Invalid or expired token' })
  }
}

// generateToken: Creates a new security pass for a user
const generateToken = (userId) => {
  // Packs the userId into a token that lasts for 7 days
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' })
}

// Export your security tools for use in auth.js and other routes
module.exports = { verifyToken, generateToken, JWT_SECRET }
