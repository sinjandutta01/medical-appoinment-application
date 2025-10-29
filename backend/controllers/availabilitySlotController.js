const sequelize = require('../config/database');

/**
 * ➕ Create Availability Slot
 */
exports.createSlot = async (req, res) => {
  try {
    const { doctor_id, day_of_week, start_time, end_time } = req.body;

    const [result] = await sequelize.query(
      `INSERT INTO availability_slots (doctor_id, day_of_week, start_time, end_time)
       VALUES ($1, $2, $3, $4)
       RETURNING id, doctor_id, day_of_week, start_time, end_time`,
      { bind: [doctor_id, day_of_week, start_time, end_time] }
    );

    res.status(201).json(result[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to create slot', error: err.message });
  }
};

/**
 * 📋 Get all slots (admin)
 */
exports.getAllSlots = async (req, res) => {
  try {
    const [rows] = await sequelize.query(`
      SELECT s.id, s.day_of_week, s.start_time, s.end_time, s.doctor_id,
             d.user_id, u.full_name AS doctor_name
      FROM availability_slots s
      JOIN doctor_profiles d ON s.doctor_id = d.id
      JOIN users u ON d.user_id = u.id
      ORDER BY s.doctor_id, s.day_of_week, s.start_time
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch slots', error: err.message });
  }
};

/**
 * 📋 Get slots for a specific doctor
 */
exports.getSlotsByDoctor = async (req, res) => {
  try {
    const { doctor_id } = req.params;

    const [rows] = await sequelize.query(
      `SELECT s.id, s.day_of_week, s.start_time, s.end_time, s.doctor_id,
              d.user_id, u.full_name AS doctor_name
       FROM availability_slots s
       JOIN doctor_profiles d ON s.doctor_id = d.id
       JOIN users u ON d.user_id = u.id
       WHERE s.doctor_id = $1
       ORDER BY s.day_of_week, s.start_time`,
      { bind: [doctor_id] }
    );

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch doctor slots', error: err.message });
  }
};

/**
 * ✏️ Update slot
 */
exports.updateSlot = async (req, res) => {
  try {
    const { id } = req.params;
    const { day_of_week, start_time, end_time } = req.body;

    const [result] = await sequelize.query(
      `UPDATE availability_slots
       SET day_of_week = $1, start_time = $2, end_time = $3
       WHERE id = $4
       RETURNING id, doctor_id, day_of_week, start_time, end_time`,
      { bind: [day_of_week, start_time, end_time, id] }
    );

    if (result.length === 0) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    res.json(result[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to update slot', error: err.message });
  }
};

/**
 * ❌ Delete slot
 */
exports.deleteSlot = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await sequelize.query(
      `DELETE FROM availability_slots
       WHERE id = $1
       RETURNING id`,
      { bind: [id] }
    );

    if (result.length === 0) {
      return res.status(404).json({ message: 'Slot not found' });
    }

    res.json({ message: 'Slot deleted successfully', id: result[0].id });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to delete slot', error: err.message });
  }
};
