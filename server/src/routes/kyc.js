const express = require('express');
const { body, validationResult } = require('express-validator');
const logger = require('../utils/logger');

const router = express.Router();

// @desc    Start KYC process
// @route   POST /api/kyc/start
// @access  Private
router.post('/start', [
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('phone').isMobilePhone('en-IN').withMessage('Please provide a valid Indian mobile number'),
  body('address').notEmpty().withMessage('Address is required')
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

    // Mock KYC session creation
    const kycSession = {
      id: `kyc_${Date.now()}`,
      userId: req.user?.id || 1,
      status: 'in_progress',
      currentStep: 'personal_info',
      personalInfo: { name, email, phone, address },
      trustScore: 20,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    logger.info(`KYC process started for user: ${email}`);

    res.status(201).json({
      success: true,
      message: 'KYC process started successfully',
      data: { kycSession }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get KYC status
// @route   GET /api/kyc/status/:sessionId
// @access  Private
router.get('/status/:sessionId', async (req, res, next) => {
  try {
    const { sessionId } = req.params;

    // Mock KYC status
    const kycStatus = {
      id: sessionId,
      status: 'completed',
      currentStep: 'verification_complete',
      trustScore: 95,
      steps: {
        personal_info: { status: 'completed', completedAt: new Date() },
        document_upload: { status: 'completed', completedAt: new Date() },
        face_verification: { status: 'completed', completedAt: new Date() },
        final_review: { status: 'completed', completedAt: new Date() }
      },
      documents: {
        aadhaar: { status: 'verified', confidence: 0.98 },
        pan: { status: 'verified', confidence: 0.95 }
      },
      faceVerification: {
        livenessScore: 0.92,
        faceMatchScore: 0.89
      },
      updatedAt: new Date()
    };

    logger.info(`KYC status requested for session: ${sessionId}`);

    res.json({
      success: true,
      data: { kycStatus }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Complete KYC process
// @route   POST /api/kyc/complete/:sessionId
// @access  Private
router.post('/complete/:sessionId', async (req, res, next) => {
  try {
    const { sessionId } = req.params;

    // Mock KYC completion
    const completedKYC = {
      id: sessionId,
      status: 'completed',
      trustScore: 100,
      certificateId: `cert_${Date.now()}`,
      completedAt: new Date(),
      validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000) // 1 year
    };

    logger.info(`KYC process completed for session: ${sessionId}`);

    res.json({
      success: true,
      message: 'KYC verification completed successfully',
      data: { kycResult: completedKYC }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Generate KYC certificate
// @route   GET /api/kyc/certificate/:sessionId
// @access  Private
router.get('/certificate/:sessionId', async (req, res, next) => {
  try {
    const { sessionId } = req.params;

    // Mock certificate generation
    const certificate = {
      id: `cert_${Date.now()}`,
      sessionId,
      downloadUrl: `/api/kyc/certificate/download/${sessionId}`,
      generatedAt: new Date(),
      validUntil: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
    };

    logger.info(`Certificate generated for session: ${sessionId}`);

    res.json({
      success: true,
      message: 'Certificate generated successfully',
      data: { certificate }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
