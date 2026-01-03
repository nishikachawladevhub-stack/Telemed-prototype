/**
 * @fileoverview API routes for handling medicine stock.
 * This file defines the endpoints for fetching and updating medicine information.
 */

// Import necessary modules
const express = require('express');
const router = express.Router();
const medicinesController = require('../controllers/medicinesController');

// Define the routes
router.get('/', medicinesController.getMedicines);
router.put('/:id', medicinesController.updateMedicineStock);

module.exports = router;