const express = require('express');
const router = express.Router();
const doctorProfileController = require('../controllers/doctorProfileController');

// Create a new doctor profile
router.post('/', doctorProfileController.createDoctorProfile);

// Get all doctor profiles
router.get('/', doctorProfileController.getAllDoctorProfiles);

router.get('/doctor', doctorProfileController.getAllDoctorProfilesFull);


// Get a single doctor profile by ID
router.get('/:id', doctorProfileController.getDoctorProfileById);

// Update a doctor profile by ID
router.put('/:id', doctorProfileController.updateDoctorProfile);

// Delete a doctor profile by ID
router.delete('/:id', doctorProfileController.deleteDoctorProfile);

module.exports = router;
