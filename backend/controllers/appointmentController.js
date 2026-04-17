const { getDb } = require('../database/db');
const { sendBookingEmail } = require('../utils/emailService');

const bookAppointment = async (req, res) => {
  try {
    const { doctor_id: raw_doctor_id, date, time } = req.body;
    const user_id = Number(req.user.id);
    const doctor_id = Number(raw_doctor_id);
    const medical_record = req.file ? req.file.path.replace(/\\/g, '/') : null;

    console.log('Book Appointment Request:', { user_id, doctor_id, date, time });
    
    if (isNaN(doctor_id)) {
        console.error('Invalid doctor_id received:', raw_doctor_id);
        return res.status(400).json({ message: 'Invalid Specialist ID' });
    }

    const db = await getDb();
    
    // Check for double booking
    console.log('Checking for existing appointments...');
    const existing = await db.get(
      'SELECT * FROM Appointments WHERE doctor_id = ? AND date = ? AND time = ? AND status != "Cancelled"',
      [doctor_id, date, time]
    );

    if (existing) {
      console.warn('Time slot already booked for doctor:', doctor_id, 'at', date, time);
      return res.status(400).json({ message: 'Time slot already booked for this doctor' });
    }

    console.log('Inserting appointment into database...');
    const result = await db.run(
      'INSERT INTO Appointments (user_id, doctor_id, date, time, medical_record) VALUES (?, ?, ?, ?, ?)',
      [user_id, doctor_id, date, time, medical_record]
    );
    console.log('Appointment inserted successfully, ID:', result.lastID);

    const patient = await db.get('SELECT name FROM Users WHERE id = ?', [user_id]);
    const doctor = await db.get('SELECT name FROM Doctors WHERE id = ?', [doctor_id]);
    
    // Safety check with isolated error handling for email
    if (patient && doctor) {
      console.log('Sending booking email to', patient.name, 'for doctor', doctor.name);
      try {
        await sendBookingEmail(patient.name, doctor.name, date, time);
      } catch (emailErr) {
        console.warn("Async Notification Delay (Internal):", emailErr.message);
      }
    } else {
      console.warn('Could not find patient or doctor for email notification:', { patient: !!patient, doctor: !!doctor });
    }

    res.status(201).json({ id: result.lastID, user_id, doctor_id, date, time, medical_record, status: 'Pending' });
  } catch (error) {
    console.error('CRITICAL BOOKING ERROR:', error);
    res.status(500).json({ 
      message: 'Server error [APP-BOOK]',
      details: error.message 
    });
  }
};

const getAppointments = async (req, res) => {
  try {
    const db = await getDb();
    let query = '';
    let params = [];
    
    // Patient sees their own, Doctor sees theirs, Admin sees all
    if (req.user.role === 'patient') {
      query = `SELECT a.*, d.name as doctor_name, d.specialization 
               FROM Appointments a 
               JOIN Doctors d ON a.doctor_id = d.id 
               WHERE a.user_id = ?`;
      params = [req.user.id];
    } else if (req.user.role === 'doctor') {
      query = `SELECT a.*, u.name as patient_name, u.email as patient_email, d.name as doctor_name
               FROM Appointments a
               JOIN Users u ON a.user_id = u.id
               JOIN Doctors d ON a.doctor_id = d.id
               WHERE d.name = (SELECT name FROM Users WHERE id = ?)`;
      params = [req.user.id];
    } else if (req.user.role === 'admin') {
      query = `SELECT a.*, u.name as patient_name, d.name as doctor_name 
               FROM Appointments a 
               JOIN Users u ON a.user_id = u.id
               JOIN Doctors d ON a.doctor_id = d.id`;
    }

    const appointments = await db.all(query, params);
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: 'Server error [APP-GET]', details: error.message });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const db = await getDb();
    
    await db.run('UPDATE Appointments SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ message: 'Appointment status updated' });
  } catch (error) {
    res.status(500).json({ message: 'Server error [APP-STATUS]', details: error.message });
  }
};

const cancelAppointment = async (req, res) => {
  try {
    const db = await getDb();
    
    // Verify it belongs to the user
    const appt = await db.get('SELECT * FROM Appointments WHERE id = ?', [req.params.id]);
    if (!appt) {
        return res.status(404).json({ message: 'Appointment not found' });
    }
    if (appt.user_id !== req.user.id && req.user.role !== 'admin') {
        return res.status(401).json({ message: 'Not authorized' });
    }

    await db.run('UPDATE Appointments SET status = "Cancelled" WHERE id = ?', [req.params.id]);
    res.json({ message: 'Appointment cancelled' });
  } catch (error) {
    res.status(500).json({ message: 'Server error [APP-CANCEL]', details: error.message });
  }
};

module.exports = { bookAppointment, getAppointments, updateStatus, cancelAppointment };
