const express = require('express');
const router = express.Router();
const db = require('../db');

// GET - Obtener todas las mascotas
router.get('/', (req, res) => {
  db.query(
    'SELECT m.*, d.nombre as nombre_dueno FROM mascotas m JOIN duenos d ON m.id_dueno = d.id',
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(results);
    }
  );
});

// GET - Obtener mascota por ID
router.get('/:id', (req, res) => {
  db.query('SELECT * FROM mascotas WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    if (results.length === 0) return res.status(404).json({ error: 'Mascota no encontrada' });
    res.json(results[0]);
  });
});

// GET - Obtener mascotas por dueño
router.get('/dueno/:id', (req, res) => {
  db.query('SELECT * FROM mascotas WHERE id_dueno = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST - Crear nueva mascota
router.post('/', (req, res) => {
  const { nombre, especie, raza, edad, id_dueno } = req.body;
  db.query(
    'INSERT INTO mascotas (nombre, especie, raza, edad, id_dueno) VALUES (?, ?, ?, ?, ?)',
    [nombre, especie, raza, edad, id_dueno],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: results.insertId, message: 'Mascota creada exitosamente' });
    }
  );
});

// PUT - Actualizar mascota
router.put('/:id', (req, res) => {
  const { nombre, especie, raza, edad, id_dueno } = req.body;
  db.query(
    'UPDATE mascotas SET nombre=?, especie=?, raza=?, edad=?, id_dueno=? WHERE id=?',
    [nombre, especie, raza, edad, id_dueno, req.params.id],
    (err, results) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: 'Mascota actualizada exitosamente' });
    }
  );
});

// DELETE - Eliminar mascota
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM mascotas WHERE id = ?', [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Mascota eliminada exitosamente' });
  });
});

module.exports = router;