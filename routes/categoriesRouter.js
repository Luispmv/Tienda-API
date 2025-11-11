const express = require('express');

// Función que retorna el router con el servicio inyectado
function categoriesRouter(categoriesService) {
  const router = express.Router();
  const service = categoriesService;

  // GET todas las categorías
  router.get('/', async (req, res, next) => {
    try {
      const categories = await service.find();
      res.json(categories);
    } catch (error) {
      next(error);
    }
  });

  // GET categoría por id
  router.get('/:id', async (req, res, next) => {
    try {
      const category = await service.findOne(req.params.id);
      res.json(category);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ message: error.message });
    }
  });

  // POST nueva categoría
  router.post('/', async (req, res, next) => {
    try {
      const { categoryName, description, active } = req.body;
      const newCategory = await service.create({ categoryName, description, active });
      res.status(201).json(newCategory);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ message: error.message });
    }
  });

  // PUT actualizar categoría completa
  router.put('/:id', async (req, res, next) => {
    try {
      const updated = await service.update(req.params.id, req.body);
      res.json(updated);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ message: error.message });
    }
  });

  // PATCH actualizar parcialmente categoría
  router.patch('/:id', async (req, res, next) => {
    try {
      const updated = await service.update(req.params.id, req.body);
      res.json(updated);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ message: error.message });
    }
  });

  // DELETE eliminar categoría
  router.delete('/:id', async (req, res, next) => {
    try {
      const deleted = await service.delete(req.params.id);
      res.json({ message: 'Categoría eliminada', deleted });
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ message: error.message });
    }
  });

  return router;
}

module.exports = categoriesRouter;
