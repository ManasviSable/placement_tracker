import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
});

const applicationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  company: { type: String, required: true, trim: true },
  role: { type: String, required: true, trim: true },
  stage: { type: String, enum: ['Applied', 'Test', 'Interview', 'Offer', 'Rejected'], default: 'Applied' },
  nextDate: Date,
}, { timestamps: true });

export const User = mongoose.model('User', userSchema);
export const Application = mongoose.model('Application', applicationSchema);
