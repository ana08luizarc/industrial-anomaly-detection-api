import mongoose from 'mongoose';

const leituraSensorSchema = new mongoose.Schema({
  timestamp: {
    type: Date,
    default: Date.now,
    required: true
  },
  sensor_id: {
    type: String,
    required: true
  },
  temperatura: {
    type: Number
  },
  pressao: {
    type: Number
  },
  frequencia: {
    type: Number
  },
  anomalia: {
    type: Boolean,
    default: false
  },
  score: {
    type: Number
  },
  acao: {
    type: String,
    enum: ['normal', 'alerta', 'isolamento'],
    default: 'normal'
  }
});

export default mongoose.model('LeituraSensor', leituraSensorSchema);