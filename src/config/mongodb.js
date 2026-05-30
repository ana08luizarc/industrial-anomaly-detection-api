import mongoose from 'mongoose';

const conectarMongoDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/iot_industrial');
    console.log('✅ MongoDB conectado com sucesso');
  } catch (erro) {
    console.warn('⚠️ MongoDB não disponível, continuando sem banco:', erro.message);
  }
};

export default conectarMongoDB;