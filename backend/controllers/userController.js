const bcrypt = require('bcryptjs');
const sequelize = require('../config/database');

const register = async (req, res) => {
  try {
    const { full_name, email, password, role_id } = req.body;
    if (!full_name || !email || !password) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    // Check if email exists
    const [existing] = await sequelize.query(
      'SELECT * FROM users WHERE email = $1',
      { bind: [email], type: sequelize.QueryTypes.SELECT }
    );

    if (existing) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const password_hash = await bcrypt.hash(password, 10);

    // Insert user
    const [result] = await sequelize.query(
      `INSERT INTO users (full_name, email, password_hash, role_id)
       VALUES ($1, $2, $3, $4)
       RETURNING id, full_name, email, role_id`,
      { bind: [full_name, email, password_hash, role_id] }
    );

    res.status(201).json({ message: 'User registered', user: result });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [user] = await sequelize.query(
      `SELECT u.*, r.name AS role_name 
       FROM users u
       LEFT JOIN roles r ON u.role_id = r.id
       WHERE u.email = $1`,
      { bind: [email], type: sequelize.QueryTypes.SELECT }
    );

    if (!user) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(400).json({ message: 'Invalid email or password' });
    }

    delete user.password_hash; // don't send hash to client
    res.json({ message: 'Login successful', user });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
const getUsers = async (req, res) => {
  try {
    const { role } = req.query;

    let query = `
      SELECT u.id, u.full_name, u.email, u.phone, u.role_id, r.name AS role_name
      FROM users u
      LEFT JOIN roles r ON u.role_id = r.id
    `;

    const binds = [];

    // Filter by role if provided
    if (role) {
      query += ` WHERE r.name = $1`;
      binds.push(role);
    }

    const [rows] = await sequelize.query(query, { bind: binds });
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


module.exports={login,register,getUsers}