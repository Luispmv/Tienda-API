const express = require("express");

// Función que retorna el router con los servicios inyectados
function productsRouter(productsService, brandsService, categoriesService) {
  const router = express.Router();
  const service = productsService;

  // GET todos los productos
  router.get("/", async (req, res, next) => {
    try {
      const products = await service.find();
      res.json(products);
    } catch (error) {
      next(error);
    }
  });

  // GET producto por ID
  router.get("/:id", async (req, res, next) => {
    try {
      const { id } = req.params;
      const product = await service.findOne(id);
      res.json(product);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ message: error.message });
    }
  });

  // POST crear producto
  router.post("/", async (req, res, next) => {
    try {
      const body = req.body;
      const newProduct = await service.create(body);
      res.status(201).json(newProduct);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ message: error.message });
    }
  });

  // PATCH actualizar parcialmente producto
  router.patch("/:id", async (req, res, next) => {
    try {
      const { id } = req.params;
      const body = req.body;
      const product = await service.update(id, body);
      res.json(product);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ message: error.message });
    }
  });

  // DELETE producto
  router.delete("/:id", async (req, res, next) => {
    try {
      const { id } = req.params;
      const respuesta = await service.delete(id);
      res.json(respuesta);
    } catch (error) {
      const status = error.status || 500;
      res.status(status).json({ message: error.message });
    }
  });

  return router;
}

module.exports = productsRouter;
