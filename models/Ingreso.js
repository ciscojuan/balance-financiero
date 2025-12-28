import mongoose from 'mongoose';

const IngresoSchema = new mongoose.Schema({
  descripcion: {
    type: String,
    required: [true, 'La descripción es requerida'],
  },
  monto: {
    type: Number,
    required: [true, 'El monto es requerido'],
  },
  fecha: {
    type: Date,
    default: Date.now,
  }
});

export default mongoose.models.Ingreso || mongoose.model('Ingreso', IngresoSchema);