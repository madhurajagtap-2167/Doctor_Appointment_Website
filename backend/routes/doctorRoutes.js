const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.get('/', doctorController.getDoctors);
router.get('/:id', doctorController.getDoctorById);
router.post('/', protect, admin, doctorController.addDoctor); // Admin only

module.exports = router;
