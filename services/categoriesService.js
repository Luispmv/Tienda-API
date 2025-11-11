const mongoose = require('mongoose');
const Category = require('../models/Category');
const Product = require('../models/Product');

class CategoriesService {
  setProductService(productService) {
    this.productService = productService;
  }

  async find() {
    return await Category.find();
  }

  async findOne(id) {
    // Validar que el ID sea un ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error('ID de categoría inválido');
      error.status = 400;
      throw error;
    }

    const category = await Category.findById(id);
    if (!category) {
      const error = new Error('Categoría no encontrada');
      error.status = 404;
      throw error;
    }
    return category;
  }

  async create(data) {
    // Validar campos requeridos
    if (!data.categoryName || !data.description) {
      const error = new Error('Los campos categoryName y description son requeridos');
      error.status = 400;
      throw error;
    }

    // Validar que no exista una categoría con el mismo nombre
    const existingCategory = await Category.findOne({
      categoryName: { $regex: new RegExp(`^${data.categoryName}$`, 'i') }
    });
    
    if (existingCategory) {
      const error = new Error('Ya existe una categoría con ese nombre');
      error.status = 400;
      throw error;
    }

    const newCategory = new Category({
      categoryName: data.categoryName,
      description: data.description,
      active: data.active !== undefined ? data.active : true
    });

    return await newCategory.save();
  }

  async update(id, changes) {
    // Validar que el ID sea un ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error('ID de categoría inválido');
      error.status = 400;
      throw error;
    }

    const category = await Category.findById(id);
    
    if (!category) {
      const error = new Error('Categoría no encontrada');
      error.status = 404;
      throw error;
    }

    // Si se cambia el nombre, validar que no exista otra categoría con ese nombre
    if (changes.categoryName) {
      const existingCategory = await Category.findOne({
        _id: { $ne: id },
        categoryName: { $regex: new RegExp(`^${changes.categoryName}$`, 'i') }
      });
      
      if (existingCategory) {
        const error = new Error('Ya existe otra categoría con ese nombre');
        error.status = 400;
        throw error;
      }
    }

    // Si se desactiva la categoría, verificar que no tenga productos con stock
    if (changes.active === false) {
      const productsWithStock = await Product.find({
        categoryId: id,
        stock: { $gt: 0 }
      });
      
      if (productsWithStock.length > 0) {
        const error = new Error(
          `No se puede desactivar una categoría con productos que tienen stock disponible. ` +
          `Hay ${productsWithStock.length} producto(s) con stock > 0.`
        );
        error.status = 400;
        throw error;
      }
    }

    const updatedCategory = await Category.findByIdAndUpdate(
      id,
      changes,
      { new: true, runValidators: true }
    );

    return updatedCategory;
  }

  async delete(id) {
    // Validar que el ID sea un ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error('ID de categoría inválido');
      error.status = 400;
      throw error;
    }

    const category = await Category.findById(id);
    
    if (!category) {
      const error = new Error('Categoría no encontrada');
      error.status = 404;
      throw error;
    }

    // Validación: no eliminar categoría si tiene productos con stock > 0
    const productsWithStock = await Product.find({ 
      categoryId: id,
      stock: { $gt: 0 }
    });
    
    if (productsWithStock.length > 0) {
      const error = new Error(
        `No se puede eliminar una categoría con productos que tienen stock disponible. ` +
        `Hay ${productsWithStock.length} producto(s) con stock > 0 asociado(s) a esta categoría. ` +
        `Primero debe reducir el stock a 0 o eliminar los productos asociados.`
      );
      error.status = 400;
      throw error;
    }

    const deleted = await Category.findByIdAndDelete(id);
    return deleted;
  }
}

module.exports = CategoriesService;

