require('dotenv').config();
require('express-async-errors');
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const connectDB = require('./config/db');
const User = require('./models/User');
const authRoutes = require('./routes/authRoutes');
const complaintRoutes = require('./routes/complaintRoutes');
const adminRoutes = require('./routes/adminRoutes');
const notificationRoutes = require('./routes/notificationRoutes');
const { errorHandler } = require('./middleware/errorHandler');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/auth', authRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notifications', notificationRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'CampusVoice API is running' });
});

app.use(errorHandler);

const port = process.env.PORT || 5000;

const createInitialAdmin = async () => {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@campusvoice.local';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Admin@123';
  const adminName = process.env.ADMIN_NAME || 'CampusVoice Admin';
  const adminDepartment = process.env.ADMIN_DEPARTMENT || 'Administration';
  const adminRollNumber = process.env.ADMIN_ROLL_NUMBER || 'ADMIN-001';

  const existingAdmin = await User.findOne({ role: 'admin' });
  if (!existingAdmin) {
    const hashedPassword = await bcrypt.hash(adminPassword, 12);
    await User.create({
      name: adminName,
      email: adminEmail,
      password: hashedPassword,
      department: adminDepartment,
      rollNumber: adminRollNumber,
      role: 'admin'
    });
    console.log(`Admin account created: ${adminEmail}`);
  } else {
    console.log('Admin account already exists');
  }
};

connectDB()
  .then(async () => {
    await createInitialAdmin();
    app.listen(port, () => {
      console.log(`Server running on port ${port}`);
    });
  })
  .catch((err) => {
    console.error('Database connection failed', err);
    process.exit(1);
  });
