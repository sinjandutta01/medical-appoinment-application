const sequelize = require('../config/database');

/**
 * ➕ Create Doctor Profile
 */
exports.createDoctorProfile = async (req, res) => {
  try {
    const { user_id, bio, license_number, clinic_address, specialization_id, consultation_fee } = req.body;

    const [result] = await sequelize.query(
      `INSERT INTO doctor_profiles 
        (user_id, bio, license_number, clinic_address, specialization_id, consultation_fee)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      {
        bind: [user_id, bio, license_number, clinic_address, specialization_id, consultation_fee]
      }
    );

    res.status(201).json(result[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to create doctor profile', error: error.message });
  }
};

/**
 * 📋 Get All Doctor Profiles
 */
exports.getAllDoctorProfiles = async (req, res) => {
  try {
    const [rows] = await sequelize.query(`
      SELECT dp.id, u.full_name AS doctor_name
      FROM doctor_profiles dp
      LEFT JOIN users u ON dp.user_id = u.id
      ORDER BY u.full_name
    `);

    res.json(rows); // [{ id, doctor_name }, ...]
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch doctor profiles', error: error.message });
  }
};

/**
 * 📋 Get All Doctor Profiles with details
 */
exports.getAllDoctorProfilesFull = async (req, res) => {
  try {
    const [rows] = await sequelize.query(`
      SELECT 
        dp.id,
        u.full_name AS doctor_name,
        dp.license_number,
        dp.clinic_address,
        dp.consultation_fee,
        dp.bio,
        s.name AS specialty_name
      FROM doctor_profiles dp
      LEFT JOIN users u ON dp.user_id = u.id
      LEFT JOIN specialties s ON dp.specialization_id = s.id
      ORDER BY u.full_name
    `);

    res.json(rows); 
    // Example row: 
    // { id: 7, doctor_name: 'John Doe', license_number: '12345', clinic_address: '123 St', consultation_fee: 50, bio: 'Some bio', specialty_name: 'Cardiology' }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch doctor profiles', error: error.message });
  }
};


/**
 * 🔍 Get Single Doctor Profile by ID
 */
exports.getDoctorProfileById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await sequelize.query(
      `SELECT dp.*, u.full_name, s.name AS specialty_name
       FROM doctor_profiles dp
       LEFT JOIN users u ON dp.user_id = u.id
       LEFT JOIN specialties s ON dp.specialization_id = s.id
       WHERE dp.id = $1`,
      { bind: [id] }
    );

    if (rows.length === 0) return res.status(404).json({ message: 'Doctor profile not found' });

    res.json(rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to fetch doctor profile', error: error.message });
  }
};

/**
 * ✏️ Update Doctor Profile
 */
exports.updateDoctorProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const { bio, license_number, clinic_address, specialization_id, consultation_fee } = req.body;

    const [result] = await sequelize.query(
      `UPDATE doctor_profiles
       SET bio = $1, license_number = $2, clinic_address = $3, specialization_id = $4, consultation_fee = $5
       WHERE id = $6
       RETURNING *`,
      {
        bind: [bio, license_number, clinic_address, specialization_id, consultation_fee, id]
      }
    );

    if (result.length === 0) return res.status(404).json({ message: 'Doctor profile not found' });

    res.json(result[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to update doctor profile', error: error.message });
  }
};

/**
 * ❌ Delete Doctor Profile
 */
exports.deleteDoctorProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await sequelize.query(
      `DELETE FROM doctor_profiles WHERE id = $1 RETURNING *`,
      { bind: [id] }
    );

    if (result.length === 0) return res.status(404).json({ message: 'Doctor profile not found' });

    res.json({ message: 'Doctor profile deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Failed to delete doctor profile', error: error.message });
  }
};
