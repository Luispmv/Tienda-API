const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');
const Brand = require('../models/Brand');

class ProductsService {
  constructor(brandsService, categoriesService) {
    this.brandsService = brandsService;
    this.categoriesService = categoriesService;
  }

  async find() {
    return await Product.find()
      .populate('categoryId', 'categoryName description active')
      .populate('brandId', 'brandName description active');
  }

  async findOne(id) {
    // Validar que el ID sea un ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error('ID de producto inválido');
      error.status = 400;
      throw error;
    }

    const product = await Product.findById(id)
      .populate('categoryId', 'categoryName description active')
      .populate('brandId', 'brandName description active');
    
    if (!product) {
      const error = new Error('Producto no encontrado');
      error.status = 404;
      throw error;
    }
    
    return product;
  }

  async create({ productName, description, price, image, categoryId, brandId, stock }) {
    if (!productName || !description || !price || !categoryId || !brandId) {
      const error = new Error(
        'Campos requeridos: productName, description, price, categoryId, brandId'
      );
      error.status = 400;
      throw error;
    }

    // Validar que categoryId sea un ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(categoryId)) {
      const error = new Error('ID de categoría inválido');
      error.status = 400;
      throw error;
    }

    // Validar que brandId sea un ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(brandId)) {
      const error = new Error('ID de marca inválido');
      error.status = 400;
      throw error;
    }

    // Validar que la categoría existe
    const categoryExists = await Category.findById(categoryId);
    if (!categoryExists) {
      const error = new Error('Categoría no encontrada');
      error.status = 404;
      throw error;
    }
    
    // Validar que la categoría esté activa
    if (!categoryExists.active) {
      const error = new Error('No se puede crear un producto en una categoría inactiva');
      error.status = 400;
      throw error;
    }

    // Validar que la marca existe
    const brandExists = await Brand.findById(brandId);
    if (!brandExists) {
      const error = new Error('Marca no encontrada');
      error.status = 404;
      throw error;
    }
    
    // Validar que la marca esté activa
    if (!brandExists.active) {
      const error = new Error('No se puede crear un producto con una marca inactiva');
      error.status = 400;
      throw error;
    }

    // Validar stock
    const stockValue = stock !== undefined ? parseInt(stock) : 0;
    if (isNaN(stockValue) || stockValue < 0) {
      const error = new Error('El stock debe ser un número mayor o igual a 0');
      error.status = 400;
      throw error;
    }

    const newProduct = new Product({
      productName,
      description,
      price: parseFloat(price),
      image: image || '',
      stock: stockValue,
      categoryId,
      brandId
    });

    const savedProduct = await newProduct.save();
    
    // Retornar con populate
    return await Product.findById(savedProduct._id)
      .populate('categoryId', 'categoryName description active')
      .populate('brandId', 'brandName description active');
  }

  async update(id, changes) {
    // Validar que el ID sea un ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error('ID de producto inválido');
      error.status = 400;
      throw error;
    }

    const product = await Product.findById(id);
    
    if (!product) {
      const error = new Error('Producto no encontrado');
      error.status = 404;
      throw error;
    }

    // Validar nuevas relaciones si se cambian
    if (changes.categoryId !== undefined) {
      // Validar que categoryId sea un ObjectId válido
      if (!mongoose.Types.ObjectId.isValid(changes.categoryId)) {
        const error = new Error('ID de categoría inválido');
        error.status = 400;
        throw error;
      }

      const categoryExists = await Category.findById(changes.categoryId);
      if (!categoryExists) {
        const error = new Error('Nueva categoría no encontrada');
        error.status = 404;
        throw error;
      }
      if (!categoryExists.active) {
        const error = new Error('No se puede asignar una categoría inactiva');
        error.status = 400;
        throw error;
      }
    }

    if (changes.brandId !== undefined) {
      // Validar que brandId sea un ObjectId válido
      if (!mongoose.Types.ObjectId.isValid(changes.brandId)) {
        const error = new Error('ID de marca inválido');
        error.status = 400;
        throw error;
      }

      const brandExists = await Brand.findById(changes.brandId);
      if (!brandExists) {
        const error = new Error('Nueva marca no encontrada');
        error.status = 404;
        throw error;
      }
      if (!brandExists.active) {
        const error = new Error('No se puede asignar una marca inactiva');
        error.status = 400;
        throw error;
      }
    }

    // Validar stock si se modifica
    if (changes.stock !== undefined) {
      const stockValue = parseInt(changes.stock);
      if (isNaN(stockValue) || stockValue < 0) {
        const error = new Error('El stock debe ser un número mayor o igual a 0');
        error.status = 400;
        throw error;
      }
      changes.stock = stockValue;
    }

    // Validar que price sea un número si se modifica
    if (changes.price !== undefined) {
      changes.price = parseFloat(changes.price);
      if (isNaN(changes.price)) {
        const error = new Error('El precio debe ser un número válido');
        error.status = 400;
        throw error;
      }
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      changes,
      { new: true, runValidators: true }
    );

    if (!updatedProduct) {
      const error = new Error('Producto no encontrado');
      error.status = 404;
      throw error;
    }

    // Hacer populate después de la actualización
    return await Product.findById(updatedProduct._id)
      .populate('categoryId', 'categoryName description active')
      .populate('brandId', 'brandName description active');
  }

  async delete(id) {
    // Validar que el ID sea un ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error('ID de producto inválido');
      error.status = 400;
      throw error;
    }

    const product = await Product.findByIdAndDelete(id);
    
    if (!product) {
      const error = new Error('Producto no encontrado');
      error.status = 404;
      throw error;
    }
    
    return product;
  }

  // Métodos auxiliares para validaciones en otros servicios
  async getProductsByBrand(brandId) {
    return await Product.find({ brandId });
  }

  async getProductsByCategory(categoryId) {
    return await Product.find({ categoryId });
  }

  async getProductsWithStockByBrand(brandId) {
    return await Product.find({ brandId, stock: { $gt: 0 } });
  }

  async getProductsWithStockByCategory(categoryId) {
    return await Product.find({ categoryId, stock: { $gt: 0 } });
  }
}

module.exports = ProductsService;
