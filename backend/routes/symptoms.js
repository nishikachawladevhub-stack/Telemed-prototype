/**
 * @fileoverview API routes for handling symptom checker requests.
 * This file defines the endpoint for predicting a disease based on user-provided symptoms.
 */

// Import necessary modules
const express = require('express');
const router = express.Router();
const symptomsController = require('../controllers/symptomsController');

// Define the route
router.post('/predict', symptomsController.predictSymptom);

module.exports = router;