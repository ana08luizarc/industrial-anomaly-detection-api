import mongoose from 'mongoose';

await mongoose.connect('mongodb://localhost:27017/iot_industrial');
console.log('MongoDB conectado!');

const LeituraSensor = mongoose.model('LeituraSensor', new mongoose.Schema({
  sensor_id: String,
  temperatura: Number,
  pressao: Number,
  frequencia: Number,
  anomalia: Boolean,
  score: Number,
  acao: String,
  timestamp: { type: Date, default: Date.now }
}));

const leitura = new LeituraSensor({
  sensor_id: 'plc-001',
  temperatura: 76,
  pressao: 105,
  frequencia: 51,
  anomalia: false,
  score: 0.07,
  acao: 'normal'
});

await leitura.save();
console.log('Leitura salva no MongoDB!');

await mongoose.disconnect();