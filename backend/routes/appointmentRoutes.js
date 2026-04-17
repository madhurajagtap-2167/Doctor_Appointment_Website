const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { protect, admin, doctorOrAdmin } = require('../middlewares/authMiddleware');

const multer = require('multer');
const path = require('path');
const fs = require('fs');

const uploadDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir);
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage: storage });

router.post('/', protect, upload.single('medical_record'), appointmentController.bookAppointment);
router.get('/', protect, appointmentController.getAppointments);
router.put('/:id/status', protect, doctorOrAdmin, appointmentController.updateStatus);
router.delete('/:id', protect, appointmentController.cancelAppointment); // for patient

module.exports = router;
