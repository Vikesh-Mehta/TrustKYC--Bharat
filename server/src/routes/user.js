const express = require('express');
const { body, validationResult } = require('express-validator');
const logger = require('../utils/logger');

const router = express.Router();

// @desc    Get user profile
// @route   GET /api/user/profile
// @access  Private
router.get('/profile', async (req, res, next) => {
  try {
    // Mock user profile
    const userProfile = {
      id: 1,
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '+91 9876543210',
      address: '123 Main Street, Mumbai, Maharashtra, 400001',
      kycStatus: 'completed',
      trustScore: 95,
      verificationLevel: 'gold',
      documents: {
        aadhaar: { status: 'verified', uploadedAt: new Date() },
        pan: { status: 'verified', uploadedAt: new Date() },
        drivingLicense: { status: 'verified', uploadedAt: new Date() }
      },
      faceVerification: {
        status: 'completed',
        completedAt: new Date(),
        score: 0.92
      },
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
      lastLogin: new Date()
    };

    res.json({
      success: true,
      data: { userProfile }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Update user profile
// @route   PUT /api/user/profile
// @access  Private
router.put('/profile', [
  body('name').optional().notEmpty().withMessage('Name cannot be empty'),
  body('email').optional().isEmail().withMessage('Please provide a valid email'),
  body('phone').optional().isMobilePhone('en-IN').withMessage('Please provide a valid Indian mobile number'),
  body('address').optional().notEmpty().withMessage('Address cannot be empty')
], async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { name, email, phone, address } = req.body;

    // Mock profile update
    const updatedProfile = {
      id: 1,
      name: name || 'John Doe',
      email: email || 'john.doe@example.com',
      phone: phone || '+91 9876543210',
      address: address || '123 Main Street, Mumbai, Maharashtra, 400001',
      updatedAt: new Date()
    };

    logger.info(`Profile updated for user: ${updatedProfile.email}`);

    res.json({
      success: true,
      message: 'Profile updated successfully',
      data: { userProfile: updatedProfile }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get user KYC history
// @route   GET /api/user/kyc-history
// @access  Private
router.get('/kyc-history', async (req, res, next) => {
  try {
    // Mock KYC history
    const kycHistory = [
      {
        id: 'kyc_001',
        status: 'completed',
        trustScore: 95,
        startedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        completedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 + 5 * 60 * 1000),
        documents: ['aadhaar', 'pan', 'drivingLicense'],
        verificationLevel: 'gold'
      },
      {
        id: 'kyc_002',
        status: 'failed',
        reason: 'Document quality insufficient',
        startedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
        failedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000 + 3 * 60 * 1000),
        documents: ['aadhaar']
      }
    ];

    res.json({
      success: true,
      data: { kycHistory }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get user dashboard data
// @route   GET /api/user/dashboard
// @access  Private
router.get('/dashboard', async (req, res, next) => {
  try {
    // Mock dashboard data
    const dashboardData = {
      user: {
        name: 'John Doe',
        trustScore: 95,
        verificationLevel: 'gold',
        kycStatus: 'completed'
      },
      stats: {
        totalDocuments: 3,
        verifiedDocuments: 3,
        lastActivity: new Date(),
        accountAge: 30 // days
      },
      recentActivity: [
        {
          id: 1,
          action: 'KYC Verification Completed',
          timestamp: new Date(),
          status: 'success'
        },
        {
          id: 2,
          action: 'Face Verification Completed',
          timestamp: new Date(Date.now() - 5 * 60 * 1000),
          status: 'success'
        },
        {
          id: 3,
          action: 'Document Upload - Driving License',
          timestamp: new Date(Date.now() - 10 * 60 * 1000),
          status: 'success'
        }
      ],
      notifications: [
        {
          id: 1,
          message: 'Your KYC verification is complete!',
          type: 'success',
          read: false,
          timestamp: new Date()
        },
        {
          id: 2,
          message: 'Document expiry reminder: PAN card expires in 6 months',
          type: 'warning',
          read: true,
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000)
        }
      ]
    };

    res.json({
      success: true,
      data: { dashboardData }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete user account
// @route   DELETE /api/user/account
// @access  Private
router.delete('/account', async (req, res, next) => {
  try {
    const { confirmDelete } = req.body;

    if (!confirmDelete) {
      return res.status(400).json({
        success: false,
        message: 'Account deletion confirmation required'
      });
    }

    logger.info('User account deletion requested');

    res.json({
      success: true,
      message: 'Account deletion request processed successfully'
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Download user data
// @route   GET /api/user/data-export
// @access  Private
router.get('/data-export', async (req, res, next) => {
  try {
    // Mock data export
    const userData = {
      exportId: `export_${Date.now()}`,
      downloadUrl: '/api/user/download/user-data.zip',
      generatedAt: new Date(),
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
      dataIncluded: [
        'Personal Information',
        'KYC History',
        'Document Metadata',
        'Verification Results',
        'Activity Logs'
      ]
    };

    logger.info('User data export requested');

    res.json({
      success: true,
      message: 'Data export generated successfully',
      data: { userData }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
