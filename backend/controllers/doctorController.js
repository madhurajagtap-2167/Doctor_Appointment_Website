const { getDb } = require('../database/db');

const getDoctors = async (req, res) => {
  try {
    const { specialization, search } = req.query;
    const db = await getDb();
    
    let query = 'SELECT * FROM Doctors WHERE 1=1';
    let params = [];
    
    if (specialization) {
      query += ' AND specialization = ?';
      params.push(specialization);
    }
    
    if (search) {
      query += ' AND name LIKE ?';
      params.push(`%${search}%`);
    }

    const doctors = await db.all(query, params);
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: 'Server error [DOC-LIST]' });
  }
};

const getDoctorById = async (req, res) => {
  try {
    const db = await getDb();
    const doctor = await db.get('SELECT * FROM Doctors WHERE id = ?', [req.params.id]);
    
    if (doctor) {
      res.json(doctor);
    } else {
      res.status(404).json({ message: 'Doctor not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error [DOC-SINGLE]' });
  }
};

const addDoctor = async (req, res) => {
  try {
    const { name, specialization, experience, availability, location } = req.body;
    const db = await getDb();
    const profile_image = `https://ui-avatars.com/api/?background=random&name=${encodeURIComponent(name)}`;
    
    const result = await db.run(
      'INSERT INTO Doctors (name, specialization, experience, location, availability, profile_image) VALUES (?, ?, ?, ?, ?, ?)',
      [name, specialization, experience, location || 'Karad', JSON.stringify(availability || ["10:00 AM", "11:00 AM"]), profile_image]
    );
    
    res.status(201).json({ id: result.lastID, name, specialization });
  } catch (error) {
    res.status(500).json({ message: 'Server error [DOC-ADD]' });
  }
};

module.exports = { getDoctors, getDoctorById, addDoctor };
