const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /users?tenant=1&role=admin
router.get('/', async (req, res) => {
  try {
    const tenantId = req.query.tenant || 1;
    const role = req.query.role || 'employee';

    let query;

    if (role === 'admin') {
      query = `
        SELECT id, full_name, email, role, salary
        FROM users
        WHERE tenant_id = $1
      `;
    } else if (role === 'manager') {
      query = `
        SELECT id, full_name, email, role
        FROM users
        WHERE tenant_id = $1
      `;
    } else {
      query = `
        SELECT id, full_name, email
        FROM users
        WHERE tenant_id = $1
      `;
    }

    const { rows } = await db.query(query, [tenantId]);
    res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to retrieve users.' });
  }
});

// GET /users/:id?tenant=1&role=admin
router.get('/:id', async (req, res) => {
  try {
    const tenantId = req.query.tenant || 1;
    const role = req.query.role || 'employee';
    const { id } = req.params;

    let query;

    if (role === 'admin') {
      query = `
        SELECT id, full_name, email, role, salary
        FROM users
        WHERE id = $1 AND tenant_id = $2
      `;
    } else if (role === 'manager') {
      query = `
        SELECT id, full_name, email, role
        FROM users
        WHERE id = $1 AND tenant_id = $2
      `;
    } else {
      query = `
        SELECT id, full_name, email
        FROM users
        WHERE id = $1 AND tenant_id = $2
      `;
    }

    const { rows } = await db.query(query, [id, tenantId]);

    if (!rows.length) {
      return res.status(404).json({ error: 'User not found.' });
    }

    res.json(rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to retrieve user.' });
  }
});

module.exports = router;
