const express = require('express');

// Función que retorna el router con el servicio inyectado
function brandsRouter(brandsService) {
  const router = express.Router();
  const service = brandsService;

  // GET todas las marcas
  router.get("/", async (req, res, next) => {
    try {
      const brands = await service.find();
      res.json(brands);
    } catch (error) {
      next(error);
    }
  });

  // GET marca por id
  router.get("/:id", async (req, res, next) => {
    try {
      const brand = await service.findOne(req.params.id);
      res.json(brand);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ message: error.message });
    }
  });

  // POST nueva marca
  router.post("/", async (req, res, next) => {
    try {
      const { brandName, description, active } = req.body;
      const newBrand = await service.create({ brandName, description, active });
      res.status(201).json(newBrand);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ message: error.message });
    }
  });

  // PUT actualizar marca completa
  router.put("/:id", async (req, res, next) => {
    try {
      const updated = await service.update(req.params.id, req.body);
      res.json(updated);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ message: error.message });
    }
  });

  // PATCH actualizar parcialmente marca
  router.patch("/:id", async (req, res, next) => {
    try {
      const updated = await service.update(req.params.id, req.body);
      res.json(updated);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ message: error.message });
    }
  });

  // DELETE eliminar marca
  router.delete("/:id", async (req, res, next) => {
    try {
      const deleted = await service.delete(req.params.id);
      res.json({ message: "Marca eliminada", deleted });
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ message: error.message });
    }
  });

  return router;
}

module.exports = brandsRouter;
