/**
 * @fileoverview Controller functions for patient records.
 * This file contains the logic for a simplified, in-memory database.
 */

// A simple in-memory array to simulate a database.
const records = [
  { id: 'rec_1', patientId: 'patient_1', diagnosis: 'Common Cold', prescription: 'Rest and fluids.' },
  { id: 'rec_2', patientId: 'patient_2', diagnosis: 'Influenza', prescription: 'Antivirals and bed rest.' }
];

// Controller function to get all records
exports.getRecords = async (req, res) => {
    try {
        res.status(200).json(records);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch records.' });
    }
};

// Controller function to add a new record
exports.addRecord = async (req, res) => {
    try {
        const newRecord = { id: `rec_${records.length + 1}`, ...req.body };
        records.push(newRecord);
        res.status(201).json({ id: newRecord.id, message: 'Record added successfully.' });
    } catch (error) {
        res.status(500).json({ error: 'Failed to add record.' });
    }
};

// Controller function to update a record
exports.updateRecord = async (req, res) => {
    try {
        const index = records.findIndex(r => r.id === req.params.id);
        if (index > -1) {
            records[index] = { ...records[index], ...req.body };
            res.status(200).json({ message: 'Record updated successfully.' });
        } else {
            res.status(404).json({ error: 'Record not found.' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to update record.' });
    }
};

// Controller function to delete a record
exports.deleteRecord = async (req, res) => {
    try {
        const initialLength = records.length;
        records = records.filter(r => r.id !== req.params.id);
        if (records.length < initialLength) {
            res.status(200).json({ message: 'Record deleted successfully.' });
        } else {
            res.status(404).json({ error: 'Record not found.' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to delete record.' });
    }
};
