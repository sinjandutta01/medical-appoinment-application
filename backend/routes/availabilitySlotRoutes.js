const express = require('express');
const router = express.Router();
const availabilitySlotController = require('../controllers/availabilitySlotController');

// ➕ Create a slot
router.post('/', availabilitySlotController.createSlot);

// 📋 Get all slots (admin view)
router.get('/', availabilitySlotController.getAllSlots);

// 📋 Get all slots for a specific doctor
router.get('/doctor/:doctor_id', availabilitySlotController.getSlotsByDoctor);

// ✏️ Update a slot
router.put('/:id', availabilitySlotController.updateSlot);

// ❌ Delete a slot
router.delete('/:id', availabilitySlotController.deleteSlot);

module.exports = router;
