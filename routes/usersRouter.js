const express = require('express');
const router = express.Router();
const UsersService = require('../services/usersService');

const service = new UsersService();

// GET todos los usuarios
router.get('/', async (req, res, next) => {
  try {
    const users = await service.find();
    res.json(users);
  } catch (error) {
    next(error);
  }
});

// GET usuario por id
router.get('/:id', async (req, res, next) => {
  try {
    const user = await service.findOne(req.params.id);
    res.json(user);
  } catch (error) {
    const status = error.status || 500;
    res.status(status).json({ message: error.message });
  }
});

// POST crear usuario
router.post('/', async (req, res, next) => {
  try {
    const { name, username, password } = req.body;
    if (!name || !username || !password) {
      return res.status(400).json({ message: 'name, username y password son requeridos' });
    }

    const newUser = await service.create({ name, username, password });
    res.status(201).json({ message: 'Usuario creado', data: newUser });
  } catch (error) {
    next(error);
  }
});

// PUT actualizar usuario completo
router.put('/:id', async (req, res, next) => {
  try {
    const updated = await service.update(req.params.id, req.body);
    res.json({ message: 'Usuario actualizado', data: updated });
  } catch (error) {
    const status = error.status || 500;
    res.status(status).json({ message: error.message });
  }
});

// PATCH actualizar parcialmente
router.patch('/:id', async (req, res, next) => {
  try {
    const updated = await service.update(req.params.id, req.body);
    res.json({ message: 'Usuario modificado', data: updated });
  } catch (error) {
    const status = error.status || 500;
    res.status(status).json({ message: error.message });
  }
});

// DELETE eliminar usuario
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await service.delete(req.params.id);
    res.json({ message: 'Usuario eliminado', data: deleted });
  } catch (error) {
    const status = error.status || 500;
    res.status(status).json({ message: error.message });
  }
});

module.exports = router;
