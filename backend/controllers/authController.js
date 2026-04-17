const { getDb } = require('../database/db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const generateToken = (id, role) => {
  return jwt.sign({ id, role }, 'secret_key_123', { expiresIn: '30d' });
};

const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      return res.status(400).json({ message: 'Please add all fields' });
    }

    const db = await getDb();
    
    // Check if user exists
    const userExists = await db.get('SELECT * FROM Users WHERE email = ?', [email]);
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const result = await db.run(
      'INSERT INTO Users (name, email, password, role) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, role]
    );

    const user = {
      id: result.lastID,
      name,
      email,
      role
    };

    res.status(201).json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user.id, user.role),
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error [AUC-REG]' });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const db = await getDb();
    
    const user = await db.get('SELECT * FROM Users WHERE email = ?', [email]);
    
    if (user && (await bcrypt.compare(password, user.password))) {
      res.json({
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        token: generateToken(user.id, user.role),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error [AUC-LOG]' });
  }
};

const getMe = async (req, res) => {
  try {
    const db = await getDb();
    const user = await db.get('SELECT id, name, email, role FROM Users WHERE id = ?', [req.user.id]);
    res.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error [AUC-ME]' });
  }
};

const getPatients = async (req, res) => {
  try {
    const db = await getDb();
    const patients = await db.all('SELECT id, name, email, role FROM Users WHERE role = "patient"');
    res.json(patients);
  } catch (error) {
    res.status(500).json({ message: 'Server error [AUC-PAT]' });
  }
};

module.exports = { register, login, getMe, getPatients };
