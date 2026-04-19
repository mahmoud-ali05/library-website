// Mohamed Atef: The Data Architect & Librarian
// This file handles all direct interactions with the MongoDB database.

const { MongoClient, ObjectId } = require('mongodb') // Imports official MongoDB tools

// Connection strings: Where the database lives in the cloud (Atlas)
const MONGO_URI = 'mongodb+srv://mo22zy:KSB6AYevqXGzCoh2@cluster0.n1x6s9a.mongodb.net/?appName=Cluster0'
const DB_NAME = 'library_bookstore'
const COLLECTION_NAME = 'users'

let mongoClient // The actual connection object
let db          // The database object

// Initialize MongoDB: Establishes the bridge between code and data
const initializeMongoDB = async () => {
  try {
    mongoClient = new MongoClient(MONGO_URI)
    await mongoClient.connect() // Connect to the cluster
    db = mongoClient.db(DB_NAME) // Select our specific database

    // Create indexes: Speed up searches and enforce rules
    const usersCollection = db.collection(COLLECTION_NAME)
    // CRITICAL: unique: true ensures no two people sign up with the same email
    await usersCollection.createIndex({ email: 1 }, { unique: true })

    console.log('MongoDB connected successfully')
    return db
  } catch (err) {
    console.error('MongoDB connection failed:', err.message)
    process.exit(1) // Crash if we can't connect (better than running with errors)
  }
}

// Collection Getter: A helper to quickly grab the "users" folder inside the DB
const getUsersCollection = () => {
  if (!db) {
    throw new Error('Database not initialized')
  }
  return db.collection(COLLECTION_NAME)
}

// createUser: Actually saves a new user to the database
const createUser = async (userData) => {
  const usersCollection = getUsersCollection()
  const result = await usersCollection.insertOne({
    name: userData.name,
    email: userData.email,
    password: userData.password, // This will be the hashed password from Hassan
    createdAt: new Date(),
    updatedAt: new Date()
  })
  return result
}

// findUserByEmail: Used during Login to find the person's account
const findUserByEmail = async (email) => {
  const usersCollection = getUsersCollection()
  return await usersCollection.findOne({ email }) // Scans the email index for a match
}

// findUserById: Used to fetch a profile once the user is already logged in
const findUserById = async (userId) => {
  const usersCollection = getUsersCollection()
  // Note: We use "new ObjectId" because MongoDB doesn't use simple ID numbers
  return await usersCollection.findOne({ _id: new ObjectId(userId) })
}

// closeMongoDB: Properly shuts down the connection when the server stops
const closeMongoDB = async () => {
  if (mongoClient) {
    await mongoClient.close()
  }
}

// Exporting your hard work so others (like Hassan) can use these functions!
module.exports = {
  initializeMongoDB,
  getUsersCollection,
  createUser,
  findUserByEmail,
  findUserById,
  closeMongoDB
}
