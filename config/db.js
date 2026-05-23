const mongoose = require('mongoose');

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/agenda_contactos';
  try {
    await mongoose.connect(uri);
    console.log('MongoDB conectado correctamente');
  } catch (err) {
    console.error('Error conectando a MongoDB:', err.message);
  }
};

module.exports = connectDB;
