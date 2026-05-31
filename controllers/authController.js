import jwt from 'jsonwebtoken';
import Admin from '../models/Admin.js';
import asyncHandler from '../utils/asyncHandler.js';

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET || 'dev-secret-change-me', {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

const resolveRole = (email) => {
  const superadminEmails = (process.env.SUPERADMIN_EMAILS || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  if (superadminEmails.includes(email.toLowerCase())) return 'superadmin';
  return 'client';
};

const adminPayload = (admin, token) => ({
  _id: admin._id,
  name: admin.name,
  email: admin.email,
  role: admin.role || 'client',
  token,
});

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ success: false, message: 'Name, email, and password are required' });
  }
  if (password.length < 6) {
    return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
  }

  const exists = await Admin.findOne({ email });
  if (exists) {
    return res.status(400).json({ success: false, message: 'Email already registered' });
  }

  const role = resolveRole(email);
  const admin = await Admin.create({ name, email, password, role });
  const token = signToken(admin._id);

  res.status(201).json({
    success: true,
    data: adminPayload(admin, token),
  });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required' });
  }

  const admin = await Admin.findOne({ email }).select('+password');
  if (!admin || !(await admin.matchPassword(password))) {
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  }

  const expectedRole = resolveRole(admin.email);
  if (admin.role !== expectedRole) {
    admin.role = expectedRole;
    await admin.save();
  }

  const token = signToken(admin._id);
  res.json({
    success: true,
    data: adminPayload(admin, token),
  });
});

export const getMe = asyncHandler(async (req, res) => {
  res.json({ success: true, data: req.admin });
});
