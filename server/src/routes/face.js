const express = require('express');
const multer = require('multer');
const logger = require('../utils/logger');

const router = express.Router();

// Configure multer for face image uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 2 * 1024 * 1024, // 2MB limit for face images
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// @desc    Perform liveness detection
// @route   POST /api/face/liveness
// @access  Private
router.post('/liveness', upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image uploaded'
      });
    }

    const { sessionId, challenge } = req.body;

    if (!sessionId) {
      return res.status(400).json({
        success: false,
        message: 'Session ID is required'
      });
    }

    // Mock liveness detection
    const livenessResult = {
      sessionId,
      challenge,
      isLive: Math.random() > 0.1, // 90% success rate
      confidence: 0.85 + Math.random() * 0.15, // 0.85-1.0 confidence
      faceDetected: true,
      qualityScore: 0.8 + Math.random() * 0.2, // 0.8-1.0 quality
      processedAt: new Date(),
      metadata: {
        imageSize: req.file.size,
        dimensions: '640x480', // Mock dimensions
        format: req.file.mimetype
      }
    };

    logger.info(`Liveness detection performed for session: ${sessionId}`);

    res.json({
      success: true,
      message: 'Liveness detection completed',
      data: { livenessResult }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Perform face matching
// @route   POST /api/face/match
// @access  Private
router.post('/match', upload.fields([
  { name: 'selfie', maxCount: 1 },
  { name: 'document', maxCount: 1 }
]), async (req, res, next) => {
  try {
    if (!req.files || !req.files.selfie || !req.files.document) {
      return res.status(400).json({
        success: false,
        message: 'Both selfie and document images are required'
      });
    }

    const { sessionId } = req.body;

    if (!sessionId) {
      return res.status(400).json({
        success: false,
        message: 'Session ID is required'
      });
    }

    // Mock face matching
    const matchResult = {
      sessionId,
      isMatch: Math.random() > 0.15, // 85% success rate
      confidence: 0.7 + Math.random() * 0.3, // 0.7-1.0 confidence
      similarity: 0.75 + Math.random() * 0.25, // 0.75-1.0 similarity
      processedAt: new Date(),
      faceDetails: {
        selfie: {
          faceDetected: true,
          qualityScore: 0.8 + Math.random() * 0.2,
          landmarks: ['eyes', 'nose', 'mouth'] // Mock landmarks
        },
        document: {
          faceDetected: true,
          qualityScore: 0.75 + Math.random() * 0.25,
          landmarks: ['eyes', 'nose', 'mouth']
        }
      }
    };

    logger.info(`Face matching performed for session: ${sessionId}`);

    res.json({
      success: true,
      message: 'Face matching completed',
      data: { matchResult }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Complete face verification
// @route   POST /api/face/verify
// @access  Private
router.post('/verify', upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No image uploaded'
      });
    }

    const { sessionId, documentId } = req.body;

    if (!sessionId || !documentId) {
      return res.status(400).json({
        success: false,
        message: 'Session ID and document ID are required'
      });
    }

    // Mock comprehensive face verification
    const verificationResult = {
      sessionId,
      documentId,
      status: 'verified',
      overallScore: 0.85 + Math.random() * 0.15,
      checks: {
        liveness: {
          passed: true,
          score: 0.9 + Math.random() * 0.1
        },
        faceMatch: {
          passed: true,
          score: 0.8 + Math.random() * 0.2
        },
        qualityCheck: {
          passed: true,
          score: 0.85 + Math.random() * 0.15
        }
      },
      processedAt: new Date(),
      verificationId: `face_verify_${Date.now()}`
    };

    logger.info(`Face verification completed for session: ${sessionId}`);

    res.json({
      success: true,
      message: 'Face verification completed successfully',
      data: { verificationResult }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get face verification status
// @route   GET /api/face/status/:sessionId
// @access  Private
router.get('/status/:sessionId', async (req, res, next) => {
  try {
    const { sessionId } = req.params;

    // Mock face verification status
    const status = {
      sessionId,
      status: 'completed',
      lastUpdated: new Date(),
      verifications: [
        {
          type: 'liveness',
          status: 'completed',
          score: 0.92,
          completedAt: new Date()
        },
        {
          type: 'face_match',
          status: 'completed',
          score: 0.88,
          completedAt: new Date()
        }
      ],
      overallResult: {
        passed: true,
        confidence: 0.90
      }
    };

    res.json({
      success: true,
      data: { status }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
