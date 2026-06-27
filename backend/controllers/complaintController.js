const fs = require('fs');
const path = require('path');
const Complaint = require('../models/Complaint');
const Notification = require('../models/Notification');
const { uploadImage } = require('../utils/cloudinary');

const getComplaintQuery = (query) => {
  const filters = {};
  if (query.search) {
    filters.$or = [
      { title: { $regex: query.search, $options: 'i' } },
      { description: { $regex: query.search, $options: 'i' } }
    ];
  }
  if (query.category) filters.category = query.category;
  if (query.status) filters.status = query.status;
  if (query.priority) filters.priority = query.priority;
  return filters;
};

const createComplaint = async (req, res) => {
  const { title, description, category, priority, isAnonymous } = req.body;
  if (!title || !description || !category || !priority) {
    return res.status(400).json({ success: false, message: 'Please provide all required complaint fields' });
  }

  let imageUrl = null;
  if (req.file) {
    const uploadResult = await uploadImage(req.file.path);
    imageUrl = uploadResult.secure_url;
    fs.unlinkSync(req.file.path);
  }

  const complaint = await Complaint.create({
    title,
    description,
    category,
    priority,
    imageUrl,
    isAnonymous: isAnonymous === 'true' || isAnonymous === true,
    createdBy: req.user._id
  });

  await Notification.create({
    userId: req.user._id,
    message: `Complaint submitted: ${title}. Track status on your dashboard.`
  });

  res.status(201).json({ success: true, data: complaint });
};

const getPublicComplaints = async (req, res) => {
  const filters = getComplaintQuery(req.query);
  const complaints = await Complaint.find(filters)
    .populate('createdBy', 'name department')
    .lean();

  const sortKey = req.query.sort;
  if (sortKey === 'mostUpvoted') {
    complaints.sort((a, b) => (b.upvotes?.length || 0) - (a.upvotes?.length || 0));
  } else if (sortKey === 'oldest') {
    complaints.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
  } else {
    complaints.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  const mapped = complaints.map((item) => ({
    ...item,
    upvoteCount: item.upvotes?.length || 0,
    isUpvoted: req.user ? item.upvotes.some((id) => id.toString() === req.user._id.toString()) : false,
    displayName: item.isAnonymous ? 'Anonymous Student' : item.createdBy?.name || 'Student',
    department: item.isAnonymous ? null : item.createdBy?.department
  }));

  res.json({ success: true, data: mapped });
};

const getMyComplaints = async (req, res) => {
  const complaints = await Complaint.find({ createdBy: req.user._id })
    .sort({ createdAt: -1 })
    .lean();
  res.json({ success: true, data: complaints });
};

const getComplaintById = async (req, res) => {
  const complaint = await Complaint.findById(req.params.id).populate('createdBy', 'name department email rollNumber');
  if (!complaint) {
    return res.status(404).json({ success: false, message: 'Complaint not found' });
  }
  const result = complaint.toObject();
  if (result.isAnonymous) {
    result.createdBy = { name: 'Anonymous Student', department: null, email: null, rollNumber: null };
  }
  res.json({ success: true, data: result });
};

const upvoteComplaint = async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) {
    return res.status(404).json({ success: false, message: 'Complaint not found' });
  }

  const hasUpvoted = complaint.upvotes.some((id) => id.toString() === req.user._id.toString());
  if (hasUpvoted) {
    complaint.upvotes = complaint.upvotes.filter((id) => id.toString() !== req.user._id.toString());
  } else {
    complaint.upvotes.push(req.user._id);
  }

  await complaint.save();
  res.json({
    success: true,
    data: {
      upvotes: complaint.upvotes.length,
      isUpvoted: !hasUpvoted
    }
  });
};

const getDashboardCounts = async (req, res) => {
  const total = await Complaint.countDocuments({ createdBy: req.user._id });
  const pending = await Complaint.countDocuments({ createdBy: req.user._id, status: 'Pending' });
  const review = await Complaint.countDocuments({ createdBy: req.user._id, status: 'Under Review' });
  const resolved = await Complaint.countDocuments({ createdBy: req.user._id, status: 'Resolved' });
  const rejected = await Complaint.countDocuments({ createdBy: req.user._id, status: 'Rejected' });

  res.json({
    success: true,
    data: { total, pending, underReview: review, resolved, rejected }
  });
};

module.exports = {
  createComplaint,
  getPublicComplaints,
  getMyComplaints,
  getComplaintById,
  upvoteComplaint,
  getDashboardCounts
};