import mongoose from 'mongoose';

const videoLogSchema = new mongoose.Schema({
  videoName: { type: String, default: 'Live Feed' },
  timestamp: { type: Date, default: Date.now },
  confidence: { type: Number, required: true },
  result: { type: String, enum: ['Violence', 'Safe'], required: true },
  alertStatus: { type: Boolean, default: false },
  evidenceImage: { type: String }, // Base64 or URL
  location: { type: String, default: 'Main Hall' }
});

export default mongoose.model('VideoLog', videoLogSchema);
