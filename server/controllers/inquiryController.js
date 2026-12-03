import { validationResult } from 'express-validator';
import ContactInquiry from '../models/ContactInquiry.js';
import { getDbStatus } from '../config/db.js';
import { sendInquiryNotification } from '../services/emailService.js';

const memoryInquiries = [];

export const createInquiry = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Please check the required inquiry fields.',
      errors: errors.array(),
    });
  }

  const payload = {
    name: req.body.name.trim(),
    phone: (req.body.phone || '').trim(),
    email: req.body.email.trim(),
    eventType: (req.body.eventType || 'Wedding Photography').trim(),
    weddingDate: (req.body.weddingDate || '').trim(),
    location: (req.body.location || '').trim(),
    packageInterest: (req.body.packageInterest || '').trim(),
    message: req.body.message.trim(),
  };

  try {
    let savedRecord;
    if (getDbStatus()) {
      savedRecord = await ContactInquiry.create(payload);
    } else {
      savedRecord = {
        _id: `mem_${Date.now()}`,
        ...payload,
        status: 'new',
        createdAt: new Date().toISOString(),
      };
      memoryInquiries.unshift(savedRecord);
    }

    let emailResult = { delivered: false, messageId: null };
    try {
      emailResult = await sendInquiryNotification(payload);
    } catch (emailErr) {
      console.warn('Email notification failed (inquiry still saved):', emailErr.message);
    }

    return res.status(201).json({
      success: true,
      message:
        'Thank you for reaching out! Herman Photography has received your inquiry and will reply shortly.',
      data: {
        id: savedRecord._id,
        name: savedRecord.name,
        email: savedRecord.email,
        emailSent: emailResult.delivered,
      },
    });
  } catch (err) {
    console.error('Create inquiry error:', err);
    return res.status(500).json({
      success: false,
      message: 'Unable to submit your inquiry right now. Please call 647-300-0315 or email her.man@hermanphotos.com.',
    });
  }
};

export const getInquiries = async (req, res) => {
  try {
    if (getDbStatus()) {
      const items = await ContactInquiry.find().sort({ createdAt: -1 }).limit(100);
      return res.json({ success: true, data: items });
    }
    return res.json({ success: true, data: memoryInquiries });
  } catch (err) {
    return res.status(500).json({ success: false, message: 'Failed to load inquiries.' });
  }
};
