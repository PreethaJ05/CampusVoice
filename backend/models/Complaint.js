const mongoose = require('mongoose');

const complaintSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: [
        'Academic Issues',
        'Hostel Issues',
        'Transport Issues',
        'Library Issues',
        'Canteen Issues',
        'Infrastructure Issues',
        'Electrical Problems',
        'Water Supply Problems',
        'Internet/Wi-Fi Issues',
        'Others'
      ],
      required: true
    },
    priority: { type: String, enum: ['Low', 'Medium', 'High'], required: true },
    imageUrl: { type: String },
    isAnonymous: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ['Pending', 'Under Review', 'In Progress', 'Resolved', 'Rejected'],
      default: 'Pending'
    },
    assignedDepartment: {
      type: String,
      enum: [
        'Academic Department',
        'Hostel Department',
        'Transport Department',
        'Library Department',
        'Maintenance Department',
        'IT Department'
      ],
      default: 'Academic Department'
    },
    remarks: { type: String, trim: true },
    upvotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Complaint', complaintSchema);
