// Hassan: Auth Specialist & API Routing Lead
// This file handles the logic for user registration and login.

const express = require('express')
const bcrypt = require('bcryptjs') // Library for hashing passwords securely
const { generateToken } = require('../middleware/auth') // Your token generator
const { createUser, findUserByEmail, findUserById } = require('../models/User') // Atef's database tools

const router = express.Router() // Create a router to handle specific URL paths

// Register route: Handles new user sign-ups
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body // Extract data from the request

    // Validation: Checking if the user provided all required information
    if (!name || !email || !password || !confirmPassword) {
      return res.status(400).json({ error: 'All fields are required' })
    }

    // Email format validation using Regex
    if (!/\S+@\S+\.\S+/.test(email)) {
      return res.status(400).json({ error: 'Invalid email format' })
    }

    // Password strength check
    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' })
    }

    // Password confirmation check
    if (password !== confirmPassword) {
      return res.status(400).json({ error: 'Passwords do not match' })
    }

    // Check if user already exists using Atef's tool
    const existingUser = await findUserByEmail(email)
    if (existingUser) {
      return res.status(400).json({ error: 'Email already registered' })
    }

    // 🔒 Hash password: NEVER store raw passwords in the database!
    // The "10" is the "salt rounds" - it makes the hash much harder to crack.
    const hashedPassword = await bcrypt.hash(password, 10)

    // Create user: Send the cleaned and hashed data to Atef's storage function
    const result = await createUser({
      name,
      email,
      password: hashedPassword
    })

    // Generate token: Give the user their security pass (JWT)
    const token = generateToken(result.insertedId.toString())

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: result.insertedId,
        name,
        email
      }
    })
  } catch (err) {
    console.error('Register error:', err)
    res.status(500).json({ error: 'Registration failed: ' + err.message })
  }
})

// Login route: Authenticates returning users
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    // Simple validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    // Find user record in the DB using Atef's tool
    const user = await findUserByEmail(email)
    if (!user) {
      return res.status(401).json({ error: 'Email not found' })
    }

    // 🔑 Compare password: Use bcrypt to check if the typed password matches the hash
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Incorrect password' })
    }

    // Generate token: Log the user in with a new JWT
    const token = generateToken(user._id.toString())

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    })
  } catch (err) {
    console.error('Login error:', err)
    res.status(500).json({ error: 'Login failed: ' + err.message })
  }
})

module.exports = router
