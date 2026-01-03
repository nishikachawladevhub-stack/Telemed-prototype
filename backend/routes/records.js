/**
 * @fileoverview API routes for handling patient records.
 * This file defines the endpoints for fetching, adding, updating, and deleting patient records.
 */

// Import necessary modules
const express = require('express');
const router = express.Router();
const recordsController = require('../controllers/recordsController');

// Define the routes
router.get('/', recordsController.getRecords);
router.post('/', recordsController.addRecord);
router.put('/:id', recordsController.updateRecord);
router.delete('/:id', recordsController.deleteRecord);

module.exports = router;