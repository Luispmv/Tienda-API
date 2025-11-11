const User = require('../models/User');

class UsersService {
  async find() {
    return await User.find();
  }

  async findOne(id) {
    const user = await User.findById(id);
    if (!user) {
      const error = new Error('User Not Found');
      error.status = 404;
      throw error;
    }
    return user;
  }

  async create(data) {
    const newUser = new User(data);
    return await newUser.save();
  }

  async update(id, changes) {
    const user = await User.findByIdAndUpdate(
      id,
      changes,
      { new: true, runValidators: true }
    );
    
    if (!user) {
      const error = new Error('User Not Found');
      error.status = 404;
      throw error;
    }
    
    return user;
  }

  async delete(id) {
    const user = await User.findByIdAndDelete(id);
    
    if (!user) {
      const error = new Error('User Not Found');
      error.status = 404;
      throw error;
    }
    
    return user;
  }
}

module.exports = UsersService;
