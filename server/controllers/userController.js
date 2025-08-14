// Update user profile info (name, education, location)
export const updateUserProfile = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, education, location } = req.body;
    const user = await User.findByIdAndUpdate(id, { name, education, location }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ name: user.name, education: user.education, location: user.location });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ message: 'User already exists' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed });
    res.status(201).json({ id: user._id, name: user.name, email: user.email });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, id: user._id, name: user.name, email: user.email });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).populate('enrolledCourses');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update user profile picture
export const updateProfilePic = async (req, res) => {
  try {
    const { id } = req.params;
    const { profilePic } = req.body; // base64 or URL
    const user = await User.findByIdAndUpdate(id, { profilePic }, { new: true });
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ profilePic: user.profilePic });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
