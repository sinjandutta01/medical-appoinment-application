const sequelize = require('../config/database');

// ✅ Create new specialty
const createSpecialty = async (req, res) => {
  try {
    const { name } = req.body;
    const [result] = await sequelize.query(
      'INSERT INTO specialties (name) VALUES ($1) RETURNING *',
      { bind: [name] }
    );
    res.status(201).json(result[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📋 Get all specialties
const getAllSpecialties = async (req, res) => {
  try {
    const [rows] = await sequelize.query('SELECT * FROM specialties ORDER BY id DESC');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✏️ Update specialty
const updateSpecialty = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const [result] = await sequelize.query(
      'UPDATE specialties SET name = $1 WHERE id = $2 RETURNING *',
      { bind: [name, id] }
    );

    if (result.length === 0) return res.status(404).json({ message: 'Specialty not found' });
    res.json(result[0]);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ❌ Delete specialty
const deleteSpecialty = async (req, res) => {
  try {
    const { id } = req.params;

    const [result] = await sequelize.query(
      'DELETE FROM specialties WHERE id = $1 RETURNING *',
      { bind: [id] }
    );

    if (result.length === 0) return res.status(404).json({ message: 'Specialty not found' });
    res.json({ message: 'Specialty deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
module.exports={createSpecialty,getAllSpecialties,updateSpecialty,deleteSpecialty}
