import mongoose from 'mongoose';

const popularGameSchema = new mongoose.Schema({
  gameName: { type: String, required: true },
  gameTitle: { type: String, default: '' },
  gamePlatform: { type: String, default: '' },
  image: { type: String, default: '' },
  winRate: { type: Number },
  maxWinnings: { type: String },
  betAmount: { type: Number },
  winAmount: { type: Number },
  playUrl: { type: String, default: '' },
  sortOrder: { type: Number, default: 0 },
  countryGroup: { type: String, lowercase: true },
  status: { type: String, enum: ['draft', 'published'], default: 'draft' },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
}, { timestamps: true });

export default mongoose.model('PopularGame', popularGameSchema);
