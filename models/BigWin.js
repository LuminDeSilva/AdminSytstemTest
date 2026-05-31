import mongoose from 'mongoose';

const bigWinSchema = new mongoose.Schema({
  gameName: { type: String, required: true },
  gameTitle: { type: String, default: '' },
  gamePlatform: { type: String, default: '' },
  providerLogo: { type: String, default: '' },
  thumbnailImage: { type: String, default: '' },
  winAmount: { type: Number },
  betAmount: { type: Number },
  totalWinnings: { type: Number },
  multiplier: { type: String, default: '' },
  winDate: { type: String, default: '' },
  winTime: { type: String, default: '' },
  playUrl: { type: String, default: '' },
  sortOrder: { type: Number, default: 0 },
  countryGroup: { type: String, lowercase: true },
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
}, { timestamps: true });

export default mongoose.model('BigWin', bigWinSchema);
