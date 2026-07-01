const express = require('express');
const router = express.Router();
const db = require('../db');

// GET /projects?tenant=1
router.get('/', async (req, res) => {
  try {
    const tenantId = req.query.tenant || 1;

    const { rows } = await db.query(
      `SELECT id, name, description, status, budget
       FROM projects
       WHERE tenant_id = $1`,
      [tenantId]
    );

    res.json(rows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to retrieve projects.' });
  }
});

// GET /projects/:id?tenant=1
router.get('/:id', async (req, res) => {
  try {
    const tenantId = req.query.tenant || 1;
    const { id } = req.params;

    const { rows } = await db.query(
      `SELECT id, name, description, status, budget
       FROM projects
       WHERE id = $1 AND tenant_id = $2`,
      [id, tenantId]
    );

    if (!rows.length) {
      return res.status(404).json({ error: 'Project not found.' });
    }

    res.json(rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to retrieve project.' });
  }
});

module.exports = router;
