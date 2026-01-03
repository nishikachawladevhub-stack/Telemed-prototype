/**
 * @fileoverview Controller functions for the AI symptom checker.
 * This file contains the logic for a simple AI model to predict a disease
 * based on a list of symptoms.
 */

// A simple in-memory "AI model" for demonstration purposes.
// In a real application, this would be a more sophisticated model
// loaded from a file or accessed via an external API.
const dummyPredictionModel = {
  "fever, cough": "Common Cold",
  "fever, headache, chills": "Influenza",
  "fever, rash, joint pain": "Dengue Fever",
  "high fever, stomach pain, weakness": "Typhoid",
  "fever, chills, nausea": "Malaria",
};

// Controller function to predict a disease based on symptoms
exports.predictSymptom = async (req, res) => {
    try {
        const { symptoms } = req.body;
        if (!symptoms) {
            return res.status(400).json({ error: 'Symptoms are required.' });
        }

        // Convert the input symptoms to a format that the model can understand
        const symptomsKey = symptoms.toLowerCase().split(',').map(s => s.trim()).sort().join(', ');

        // Get prediction from the dummy model
        const prediction = dummyPredictionModel[symptomsKey] || "Unknown Disease";

        // Respond with the prediction
        res.status(200).json({ prediction });

    } catch (error) {
        console.error("Error in symptom prediction:", error);
        res.status(500).json({ error: 'Failed to get symptom prediction.' });
    }
};