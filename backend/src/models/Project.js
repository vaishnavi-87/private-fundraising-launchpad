import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  founder: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  projectName: { type: String, required: true },
  description: { type: String, required: true },
  fundingGoal: { type: Number, required: true },
  tokenPrice: { type: Number, required: true },
  totalTokens: { type: Number, required: true },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  status: { type: String, enum: ['pending', 'active', 'funded', 'failed', 'distributed'], default: 'pending' },
  contractAddress: { type: String, default: '' },
  totalRaised: { type: Number, default: 0 },
  transactionHashes: [{ type: String }],
  isApprovedByAdmin: { type: Boolean, default: false },
  coverImage: { type: String, default: '' }
});

export default mongoose.model('Project', projectSchema);