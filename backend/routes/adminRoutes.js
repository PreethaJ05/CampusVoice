const express = require('express');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/admin');
const {
  getAllComplaints,
  updateComplaint,
  deleteComplaint,
  getUsers,
  deleteUser,
  getAnalytics
} = require('../controllers/adminController');

const router = express.Router();
router.use(protect, adminOnly);

router.get('/complaints', getAllComplaints);
router.put('/complaints/:id', updateComplaint);
router.delete('/complaints/:id', deleteComplaint);
router.get('/users', getUsers);
router.delete('/users/:id', deleteUser);
router.get('/analytics', getAnalytics);

module.exports = router;
