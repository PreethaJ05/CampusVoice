const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Notification = require('../models/Notification');

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

const register = async (req, res) => {
  const { name, email, password, department, rollNumber } = req.body;
  if (!name || !email || !password || !department || !rollNumber) {
    return res.status(400).json({ success: false, message: 'All fields are required' });
  }

  const existingEmail = await User.findOne({ email });
  if (existingEmail) {
    return res.status(409).json({ success: false, message: 'Email already registered' });
  }

  const existingRoll = await User.findOne({ rollNumber });
  if (existingRoll) {
    return res.status(409).json({ success: false, message: 'Roll number already in use' });
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashedPassword, department, rollNumber });

  await Notification.create({
    userId: user._id,
    message: 'Welcome to CampusVoice! Start submitting complaints and track campus issues.'
  });

  res.status(201).json({
    success: true,
    data: {
      user: { id: user._id, name: user.name, email: user.email, role: user.role, department: user.department, rollNumber: user.rollNumber },
      token: generateToken(user._id)
    }
  });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ success: false, message: 'Email and password are required' });
  }

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  res.json({
    success: true,
    data: {
      user: { id: user._id, name: user.name, email: user.email, role: user.role, department: user.department, rollNumber: user.rollNumber },
      token: generateToken(user._id)
    }
  });
};

module.exports = { register, login };
