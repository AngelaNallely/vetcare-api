const express = require('express');
const router = express.Router();
const db = require('../db');

// GET - Obtener todos los dueños
router.get('/', (req, res) => {
  db.query('SELECT * FROM duenos', (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET - Obtener un dueño por ID
router.get('/:id', (req, res) => {
  db.query('SELECT * FROM duenos WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: 'Dueño no encontrado' });
    res.json(results[0]);
  });
});

// POST - Crear nuevo dueño
router.post('/', (req, res) => {
  const { nombre, telefono, correo, direccion } = req.body;
  db.query(
    'INSERT INTO duenos (nombre, telefono, correo, direccion) VALUES (?, ?, ?, ?)',
    [nombre, telefono, correo, direccion],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: results.insertId, message: 'Dueño creado exitosamente' });
    }
  );
});

// PUT - Actualizar dueño
router.put('/:id', (req, res) => {
  const { nombre, telefono, correo, direccion } = req.body;
  db.query(
    'UPDATE duenos SET nombre=?, telefono=?, correo=?, direccion=? WHERE id=?',
    [nombre, telefono, correo, direccion, req.params.id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Dueño actualizado exitosamente' });
    }
  );
});

// DELETE - Eliminar dueño
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM duenos WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Dueño eliminado exitosamente' });
  });
});

module.exports = router;