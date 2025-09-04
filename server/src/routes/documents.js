const express = require('express');
const multer = require('multer');
const logger = require('../utils/logger');

const router = express.Router();

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'), false);
    }
  }
});

// @desc    Upload document
// @route   POST /api/documents/upload
// @access  Private
router.post('/upload', upload.single('document'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No file uploaded'
      });
    }

    const { documentType, sessionId } = req.body;

    if (!documentType || !sessionId) {
      return res.status(400).json({
        success: false,
        message: 'Document type and session ID are required'
      });
    }

    // Mock OCR processing
    const ocrResult = {
      documentType,
      extractedData: {
        name: 'John Doe',
        documentNumber: documentType === 'aadhaar' ? '1234 5678 9012' : 'ABCDE1234F',
        dateOfBirth: '1990-01-01',
        address: '123 Main Street, City, State, 123456'
      },
      confidence: 0.95,
      isValid: true,
      verificationStatus: 'verified'
    };

    // Mock document storage
    const document = {
      id: `doc_${Date.now()}`,
      sessionId,
      type: documentType,
      filename: req.file.originalname,
      size: req.file.size,
      mimeType: req.file.mimetype,
      ocrResult,
      uploadedAt: new Date(),
      status: 'processed'
    };

    logger.info(`Document uploaded: ${documentType} for session ${sessionId}`);

    res.status(201).json({
      success: true,
      message: 'Document uploaded and processed successfully',
      data: { document }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Verify document with government database
// @route   POST /api/documents/verify/:documentId
// @access  Private
router.post('/verify/:documentId', async (req, res, next) => {
  try {
    const { documentId } = req.params;

    // Mock government database verification
    const verificationResult = {
      documentId,
      status: 'verified',
      confidence: 0.92,
      governmentResponse: {
        isValid: true,
        lastUpdated: new Date(),
        source: 'UIDAI' // or other relevant authority
      },
      verifiedAt: new Date()
    };

    logger.info(`Document verification completed for: ${documentId}`);

    res.json({
      success: true,
      message: 'Document verified successfully',
      data: { verificationResult }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get document details
// @route   GET /api/documents/:documentId
// @access  Private
router.get('/:documentId', async (req, res, next) => {
  try {
    const { documentId } = req.params;

    // Mock document details
    const document = {
      id: documentId,
      type: 'aadhaar',
      status: 'verified',
      filename: 'aadhaar_scan.jpg',
      uploadedAt: new Date(),
      ocrResult: {
        confidence: 0.95,
        extractedData: {
          name: 'John Doe',
          documentNumber: '1234 5678 9012'
        }
      },
      verificationResult: {
        status: 'verified',
        confidence: 0.92
      }
    };

    res.json({
      success: true,
      data: { document }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete document
// @route   DELETE /api/documents/:documentId
// @access  Private
router.delete('/:documentId', async (req, res, next) => {
  try {
    const { documentId } = req.params;

    logger.info(`Document deleted: ${documentId}`);

    res.json({
      success: true,
      message: 'Document deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Download document
// @route   GET /api/documents/download/:documentId
// @access  Private
router.get('/download/:documentId', async (req, res, next) => {
  try {
    const { documentId } = req.params;

    // In a real implementation, you would fetch the file from storage
    logger.info(`Document download requested: ${documentId}`);

    res.json({
      success: true,
      message: 'Document download URL generated',
      data: {
        downloadUrl: `/api/documents/file/${documentId}`,
        expiresAt: new Date(Date.now() + 60 * 60 * 1000) // 1 hour
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
