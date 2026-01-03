/**
 * @fileoverview Data model for a patient record.
 * This file defines the structure and validation for a patient record object.
 */

// A simple function to validate a record object
function validateRecord(record) {
    if (!record || typeof record !== 'object') {
        return { isValid: false, message: 'Record must be a valid object.' };
    }

    // Check for required fields
    if (!record.patientId) {
        return { isValid: false, message: 'Patient ID is required.' };
    }
    if (!record.diagnosis) {
        return { isValid: false, message: 'Diagnosis is required.' };
    }
    if (!record.prescription) {
        return { isValid: false, message: 'Prescription is required.' };
    }

    return { isValid: true, message: 'Record is valid.' };
}

// Export the validation function
module.exports = {
    validateRecord
};
