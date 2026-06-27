const express = require('express');
const { protect, optionalProtect } = require('../middleware/auth');
const upload = require('../middleware/upload');
const {
  createComplaint,
  getPublicComplaints,
  getMyComplaints,
  getComplaintById,
  upvoteComplaint,
  getDashboardCounts
} = require('../controllers/complaintController');

const router = express.Router();

router.get('/feed', optionalProtect, getPublicComplaints);
router.get('/dashboard', protect, getDashboardCounts);
router.get('/mine', protect, getMyComplaints);
router.get('/:id', protect, getComplaintById);
router.post('/', protect, upload.single('image'), createComplaint);
router.post('/:id/upvote', protect, upvoteComplaint);

module.exports = router;
