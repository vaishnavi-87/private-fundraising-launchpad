import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['investor', 'founder', 'admin'], default: 'investor' },
  isKYCVerified: { type: Boolean, default: false },
  walletAddress: { type: String, default: '' },
  kycDocumentHash: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('User', userSchema);