const Complaint = require('../models/Complaint');
const User = require('../models/User');
const Notification = require('../models/Notification');

const getAllComplaints = async (req, res) => {
  const filters = {};
  if (req.query.search) {
    filters.$or = [
      { title: { $regex: req.query.search, $options: 'i' } },
      { description: { $regex: req.query.search, $options: 'i' } },
      { category: { $regex: req.query.search, $options: 'i' } }
    ];
  }
  if (req.query.status) filters.status = req.query.status;
  if (req.query.category) filters.category = req.query.category;
  if (req.query.priority) filters.priority = req.query.priority;

  const complaints = await Complaint.find(filters)
    .populate('createdBy', 'name department email')
    .lean();

  const sortKey = req.query.sort;
  if (sortKey === 'mostUpvoted') {
    complaints.sort((a, b) => (b.upvotes?.length || 0) - (a.upvotes?.length || 0));
  } else {
    complaints.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  const formatted = complaints.map((item) => ({
    ...item,
    upvoteCount: item.upvotes?.length || 0
  }));

  res.json({ success: true, data: formatted });
};

const updateComplaint = async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) {
    return res.status(404).json({ success: false, message: 'Complaint not found' });
  }

  const { status, assignedDepartment, remarks } = req.body;
  if (status) complaint.status = status;
  if (assignedDepartment) complaint.assignedDepartment = assignedDepartment;
  if (remarks !== undefined) complaint.remarks = remarks;
  await complaint.save();

  await Notification.create({
    userId: complaint.createdBy,
    message: `Your complaint '${complaint.title}' was updated to ${complaint.status}.`
  });

  res.json({ success: true, data: complaint });
};

const deleteComplaint = async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) {
    return res.status(404).json({ success: false, message: 'Complaint not found' });
  }
  await complaint.deleteOne();
  res.json({ success: true, message: 'Complaint deleted successfully' });
};

const getUsers = async (req, res) => {
  const users = await User.find({ role: 'student' }).select('-password');
  res.json({ success: true, data: users });
};

const deleteUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, message: 'User not found' });
  }
  await user.deleteOne();
  res.json({ success: true, message: 'Student removed successfully' });
};

const getAnalytics = async (req, res) => {
  const totalComplaints = await Complaint.countDocuments();
  const totalStudents = await User.countDocuments({ role: 'student' });
  const pending = await Complaint.countDocuments({ status: 'Pending' });
  const underReview = await Complaint.countDocuments({ status: 'Under Review' });
  const inProgress = await Complaint.countDocuments({ status: 'In Progress' });
  const resolved = await Complaint.countDocuments({ status: 'Resolved' });
  const rejected = await Complaint.countDocuments({ status: 'Rejected' });

  const categoryStats = await Complaint.aggregate([
    { $group: { _id: '$category', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);

  const priorityStats = await Complaint.aggregate([
    { $group: { _id: '$priority', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]);

  const monthlyTrends = await Complaint.aggregate([
    {
      $group: {
        _id: { year: { $year: '$createdAt' }, month: { $month: '$createdAt' } },
        count: { $sum: 1 }
      }
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } }
  ]);

  const topUpvotedDocs = await Complaint.find().lean();
  topUpvotedDocs.sort((a, b) => (b.upvotes?.length || 0) - (a.upvotes?.length || 0));
  const topUpvoted = topUpvotedDocs.slice(0, 5).map((item) => ({
    _id: item._id,
    title: item.title,
    status: item.status,
    upvoteCount: item.upvotes?.length || 0
  }));

  res.json({
    success: true,
    data: {
      totalComplaints,
      totalStudents,
      pending,
      underReview,
      inProgress,
      resolved,
      rejected,
      categoryStats,
      priorityStats,
      monthlyTrends,
      topUpvoted
    }
  });
};

module.exports = {
  getAllComplaints,
  updateComplaint,
  deleteComplaint,
  getUsers,
  deleteUser,
  getAnalytics
};