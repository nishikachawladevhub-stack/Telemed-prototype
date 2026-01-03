/**
 * @fileoverview Controller functions for medicine stock.
 * This file contains the logic for a simplified, in-memory database.
 */

// A simple in-memory array to simulate a database.
const medicines = [
  { id: 'med_1', name: 'Paracetamol', stock: 150, price: 5.00 },
  { id: 'med_2', name: 'Ibuprofen', stock: 75, price: 8.50 },
  { id: 'med_3', name: 'Amoxicillin', stock: 200, price: 12.75 }
];

// Controller function to get all medicines
exports.getMedicines = async (req, res) => {
    try {
        res.status(200).json(medicines);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch medicines.' });
    }
};

// Controller function to update a medicine's stock
exports.updateMedicineStock = async (req, res) => {
    try {
        const { newStock } = req.body;
        const index = medicines.findIndex(m => m.id === req.params.id);
        if (index > -1) {
            medicines[index].stock = newStock;
            res.status(200).json({ message: 'Medicine stock updated successfully.' });
        } else {
            res.status(404).json({ error: 'Medicine not found.' });
        }
    } catch (error) {
        res.status(500).json({ error: 'Failed to update medicine stock.' });
    }
};