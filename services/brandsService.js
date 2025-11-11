const mongoose = require('mongoose');
const Brand = require('../models/Brand');
const Product = require('../models/Product');

class BrandsService {
  setProductService(productService) {
    this.productService = productService;
  }

  async find() {
    return await Brand.find();
  }

  async findOne(id) {
    // Validar que el ID sea un ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error('ID de marca inválido');
      error.status = 400;
      throw error;
    }

    const brand = await Brand.findById(id);
    if (!brand) {
      const error = new Error('Marca no encontrada');
      error.status = 404;
      throw error;
    }
    return brand;
  }

  async create(data) {
    // Validar campos requeridos
    if (!data.brandName || !data.description) {
      const error = new Error('Los campos brandName y description son requeridos');
      error.status = 400;
      throw error;
    }

    // Validar que no exista una marca con el mismo nombre
    const existingBrand = await Brand.findOne({
      brandName: { $regex: new RegExp(`^${data.brandName}$`, 'i') }
    });
    
    if (existingBrand) {
      const error = new Error('Ya existe una marca con ese nombre');
      error.status = 400;
      throw error;
    }

    const newBrand = new Brand({
      brandName: data.brandName,
      description: data.description,
      active: data.active !== undefined ? data.active : true
    });

    return await newBrand.save();
  }

  async update(id, changes) {
    // Validar que el ID sea un ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error('ID de marca inválido');
      error.status = 400;
      throw error;
    }

    const brand = await Brand.findById(id);
    
    if (!brand) {
      const error = new Error('Marca no encontrada');
      error.status = 404;
      throw error;
    }

    // Si se cambia el nombre, validar que no exista otra marca con ese nombre
    if (changes.brandName) {
      const existingBrand = await Brand.findOne({
        _id: { $ne: id },
        brandName: { $regex: new RegExp(`^${changes.brandName}$`, 'i') }
      });
      
      if (existingBrand) {
        const error = new Error('Ya existe otra marca con ese nombre');
        error.status = 400;
        throw error;
      }
    }

    // Si se desactiva la marca, verificar que no tenga productos con stock
    if (changes.active === false) {
      const productsWithStock = await Product.find({
        brandId: id,
        stock: { $gt: 0 }
      });
      
      if (productsWithStock.length > 0) {
        const error = new Error(
          `No se puede desactivar una marca con productos que tienen stock disponible. ` +
          `Hay ${productsWithStock.length} producto(s) con stock > 0.`
        );
        error.status = 400;
        throw error;
      }
    }

    const updatedBrand = await Brand.findByIdAndUpdate(
      id,
      changes,
      { new: true, runValidators: true }
    );

    return updatedBrand;
  }

  async delete(id) {
    // Validar que el ID sea un ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(id)) {
      const error = new Error('ID de marca inválido');
      error.status = 400;
      throw error;
    }

    const brand = await Brand.findById(id);
    
    if (!brand) {
      const error = new Error('Marca no encontrada');
      error.status = 404;
      throw error;
    }

    // Validación: no eliminar marca si tiene productos con stock > 0
    const productsWithStock = await Product.find({ 
      brandId: id,
      stock: { $gt: 0 }
    });
    
    if (productsWithStock.length > 0) {
      const error = new Error(
        `No se puede eliminar una marca con productos que tienen stock disponible. ` +
        `Hay ${productsWithStock.length} producto(s) con stock > 0 asociado(s) a esta marca. ` +
        `Primero debe reducir el stock a 0 o eliminar los productos asociados.`
      );
      error.status = 400;
      throw error;
    }

    const deleted = await Brand.findByIdAndDelete(id);
    return deleted;
  }
}

module.exports = BrandsService;

