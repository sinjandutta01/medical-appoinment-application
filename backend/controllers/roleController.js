const sequelize = require('../config/database');

// ✅ Create new role
const createRole = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: 'Role name is required' });

    // check if exists
    const [existing] = await sequelize.query(
      'SELECT * FROM roles WHERE name = $1',
      { bind: [name], type: sequelize.QueryTypes.SELECT }
    );

    if (existing) {
      return res.status(400).json({ message: 'Role already exists' });
    }

    const [newRole] = await sequelize.query(
      'INSERT INTO roles (name) VALUES ($1) RETURNING *',
      { bind: [name] }
    );

    res.status(201).json({ message: 'Role created', role: newRole });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get all roles
const getAllRoles = async (req, res) => {
  try {
    const roles = await sequelize.query('SELECT * FROM roles ORDER BY id', {
      type: sequelize.QueryTypes.SELECT
    });
    res.json(roles);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Get single role by ID
const getRoleById = async (req, res) => {
  try {
    const { id } = req.params;
    const [role] = await sequelize.query(
      'SELECT * FROM roles WHERE id = $1',
      { bind: [id], type: sequelize.QueryTypes.SELECT }
    );

    if (!role) return res.status(404).json({ message: 'Role not found' });

    res.json(role);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Update role
const updateRole = async (req, res) => {
  try {
    const { id } = req.params;
    const { name } = req.body;

    const [updated] = await sequelize.query(
      'UPDATE roles SET name = $1 WHERE id = $2 RETURNING *',
      { bind: [name, id] }
    );

    if (!updated) return res.status(404).json({ message: 'Role not found' });

    res.json({ message: 'Role updated', role: updated });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ✅ Delete role
const deleteRole = async (req, res) => {
  try {
    const { id } = req.params;

    const [deleted] = await sequelize.query(
      'DELETE FROM roles WHERE id = $1 RETURNING *',
      { bind: [id] }
    );

    if (!deleted) return res.status(404).json({ message: 'Role not found' });

    res.json({ message: 'Role deleted', role: deleted });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
module.exports={createRole,getAllRoles,getRoleById,updateRole,deleteRole}
