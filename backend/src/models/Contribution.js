import mongoose from 'mongoose';

const contributionSchema = new mongoose.Schema({
  investor: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  amount: { type: Number, required: true },
  tokensAllocated: { type: Number, required: true },
  txHash: { type: String, required: true },
  blockchainProof: { type: String, required: true }, // Store SHA-256 validation proof hash
  timestamp: { type: Date, default: Date.now },
  isPrivate: { type: Boolean, default: true }
});

export default mongoose.model('Contribution', contributionSchema);