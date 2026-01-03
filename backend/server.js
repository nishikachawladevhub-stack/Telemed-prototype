/**
 * @fileoverview The main server file for the Node.js backend.
 * It sets up an Express server and defines the API routes for the application.
 */

// Import necessary modules
const express = require('express');
const bodyParser = require('body-parser');

// Initialize the Express app
const app = express();
const PORT = process.env.PORT || 3000; // Use the environment port or 3000 as a default

// Middleware to parse incoming JSON requests
app.use(bodyParser.json());

// Import API routes
const recordsRoutes = require('./routes/records');
const medicinesRoutes = require('./routes/medicines');
const symptomsRoutes = require('./routes/symptoms');

// Use the imported routes
app.use('/api/records', recordsRoutes);
app.use('/api/medicines', medicinesRoutes);
app.use('/api/symptoms', symptomsRoutes);

// Simple root route to confirm the server is running
app.get('/', (req, res) => {
    res.send('Telemedicine App Backend is running!');
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
