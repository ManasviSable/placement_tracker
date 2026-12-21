import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, Application } from './models.js';

const app = express();
app.use(cors());
app.use(express.json());

const fail = (res, code, message) => res.status(code).json({ message });
const makeToken = (user) => jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });

app.post('/api/register', async (req, res) => {
  const { email, password } = req.body ?? {};
  if (typeof email !== 'string' || !email.includes('@') || typeof password !== 'string' || password.length < 6)
    return fail(res, 400, 'Enter a valid email and a password of 6+ characters');
  if (await User.findOne({ email: email.trim().toLowerCase() })) return fail(res, 409, 'Email already registered');
  const user = await User.create({ email, password: await bcrypt.hash(password, 10) });
  res.status(201).json({ token: makeToken(user) });
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body ?? {};
  const user = await User.findOne({ email: String(email).trim().toLowerCase() });
  if (!user || !(await bcrypt.compare(String(password), user.password)))
    return fail(res, 401, 'Wrong email or password');
  res.json({ token: makeToken(user) });
});

function auth(req, res, next) {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    req.userId = jwt.verify(token, process.env.JWT_SECRET).id;
    next();
  } catch {
    fail(res, 401, 'Please log in again');
  }
}

const pick = ({ company, role, stage, nextDate } = {}) => ({ company, role, stage, nextDate });

app.get('/api/applications', auth, async (req, res) => {
  res.json(await Application.find({ user: req.userId }).sort({ createdAt: -1 }));
});

app.post('/api/applications', auth, async (req, res) => {
  res.status(201).json(await Application.create({ ...pick(req.body), user: req.userId }));
});

app.patch('/api/applications/:id', auth, async (req, res) => {
  const item = await Application.findOneAndUpdate(
    { _id: req.params.id, user: req.userId },
    { stage: req.body?.stage },
    { new: true, runValidators: true });
  item ? res.json(item) : fail(res, 404, 'Not found');
});

app.delete('/api/applications/:id', auth, async (req, res) => {
  const item = await Application.findOneAndDelete({ _id: req.params.id, user: req.userId });
  item ? res.status(204).end() : fail(res, 404, 'Not found');
});

app.use((err, req, res, next) => {
  if (err.name === 'ValidationError' || err.name === 'CastError') return fail(res, 400, 'Check the details you entered');
  console.error(err);
  fail(res, 500, 'Something went wrong');
});

await mongoose.connect(process.env.MONGO_URI);
app.listen(5000, () => console.log('API running on http://localhost:5000'));
