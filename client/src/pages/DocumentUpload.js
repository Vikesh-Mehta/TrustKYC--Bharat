import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { 
  Upload, 
  CheckCircle, 
  X, 
  ArrowRight, 
  ArrowLeft, 
  Camera,
  FileText,
  AlertCircle,
  Eye
} from 'lucide-react';
import { useKYC } from '../context/KYCContext';
import toast from 'react-hot-toast';

const DocumentUpload = () => {
  const navigate = useNavigate();
  const { state, actions } = useKYC();
  const [selectedDocType, setSelectedDocType] = useState('aadhaar');
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);

  const documentTypes = [
    { 
      id: 'aadhaar', 
      name: 'Aadhaar Card', 
      icon: '🆔',
      required: true,
      description: 'Government issued identity card'
    },
    { 
      id: 'pan', 
      name: 'PAN Card', 
      icon: '📄',
      required: true,
      description: 'Permanent Account Number card'
    },
    { 
      id: 'drivingLicense', 
      name: 'Driving License', 
      icon: '🚗',
      required: false,
      description: 'Valid driving license'
    },
    { 
      id: 'voterId', 
      name: 'Voter ID', 
      icon: '🗳️',
      required: false,
      description: 'Election commission ID'
    },
  ];

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('File size should be less than 5MB');
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file');
      return;
    }

    setIsProcessing(true);

    try {
      // Create preview URL
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);

      // Simulate OCR and validation
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock OCR results
      const mockOCRData = {
        extractedText: 'Document text extracted successfully',
        confidence: 0.95,
        documentNumber: selectedDocType === 'aadhaar' ? '1234 5678 9012' : 'ABCDE1234F',
        isValid: true
      };

      // Store document data
      const documentData = {
        file: file,
        type: selectedDocType,
        ocrData: mockOCRData,
        uploadedAt: new Date(),
        previewUrl: url
      };

      actions.addDocument(selectedDocType, documentData);
      toast.success('Document uploaded and verified successfully!');

    } catch (error) {
      toast.error('Failed to process document. Please try again.');
      console.error('Document processing error:', error);
    } finally {
      setIsProcessing(false);
    }
  }, [selectedDocType, actions]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: false,
    disabled: isProcessing
  });

  const removeDocument = (docType) => {
    actions.removeDocument(docType);
    if (state.documents[docType]?.previewUrl) {
      URL.revokeObjectURL(state.documents[docType].previewUrl);
    }
    setPreviewUrl(null);
    toast.success('Document removed successfully');
  };

  const handleNext = () => {
    const hasRequiredDocs = documentTypes
      .filter(doc => doc.required)
      .every(doc => state.documents[doc.id]);

    if (!hasRequiredDocs) {
      toast.error('Please upload all required documents');
      return;
    }

    actions.setCurrentStep(2);
    navigate('/face-verification');
  };

  const goBack = () => {
    navigate('/kyc');
  };

  const uploadedDocsCount = Object.keys(state.documents).filter(key => state.documents[key]).length;
  const totalRequiredDocs = documentTypes.filter(doc => doc.required).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Document Upload
          </h1>
          <p className="text-gray-600">
            Upload clear photos of your identity documents
          </p>
          <div className="mt-4 text-sm text-gray-500">
            {uploadedDocsCount} of {totalRequiredDocs} required documents uploaded
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Document Type Selector */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Select Document Type
              </h2>
              <div className="space-y-3">
                {documentTypes.map((docType) => (
                  <button
                    key={docType.id}
                    onClick={() => setSelectedDocType(docType.id)}
                    className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                      selectedDocType === docType.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <span className="text-xl">{docType.icon}</span>
                        <span className="font-medium text-gray-900">
                          {docType.name}
                        </span>
                      </div>
                      {state.documents[docType.id] && (
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      )}
                    </div>
                    <p className="text-sm text-gray-600">{docType.description}</p>
                    {docType.required && (
                      <span className="inline-block mt-2 text-xs bg-red-100 text-red-600 px-2 py-1 rounded">
                        Required
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Upload Area */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900">
                  Upload {documentTypes.find(d => d.id === selectedDocType)?.name}
                </h2>
                {state.documents[selectedDocType] && (
                  <button
                    onClick={() => removeDocument(selectedDocType)}
                    className="text-red-600 hover:text-red-700 text-sm font-medium flex items-center space-x-1"
                  >
                    <X className="h-4 w-4" />
                    <span>Remove</span>
                  </button>
                )}
              </div>

              {/* Upload Zone */}
              {!state.documents[selectedDocType] ? (
                <div
                  {...getRootProps()}
                  className={`upload-zone ${isDragActive ? 'dragover' : ''} ${
                    isProcessing ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <input {...getInputProps()} />
                  <div className="text-center">
                    {isProcessing ? (
                      <div className="space-y-4">
                        <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
                        <div>
                          <p className="text-lg font-medium text-gray-900">Processing Document...</p>
                          <p className="text-gray-600">Extracting and validating information</p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <Upload className="w-16 h-16 text-gray-400 mx-auto" />
                        <div>
                          <p className="text-lg font-medium text-gray-900">
                            {isDragActive ? 'Drop the file here' : 'Drag & drop your document'}
                          </p>
                          <p className="text-gray-600">or click to select a file</p>
                        </div>
                        <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Camera className="h-4 w-4" />
                            <span>Take Photo</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <FileText className="h-4 w-4" />
                            <span>Upload File</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* Document Preview */
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <img
                        src={state.documents[selectedDocType].previewUrl}
                        alt="Document preview"
                        className="w-24 h-16 object-cover rounded-lg border border-gray-200"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <span className="font-medium text-gray-900">Document Verified</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {state.documents[selectedDocType].ocrData?.extractedText}
                      </p>
                      <div className="flex items-center space-x-4 text-xs text-gray-500">
                        <span>
                          Confidence: {Math.round(state.documents[selectedDocType].ocrData?.confidence * 100)}%
                        </span>
                        <span>•</span>
                        <span>
                          Doc #: {state.documents[selectedDocType].ocrData?.documentNumber}
                        </span>
                      </div>
                    </div>
                    <button className="text-blue-600 hover:text-blue-700">
                      <Eye className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Guidelines */}
              <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex items-start space-x-3">
                  <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium text-yellow-800">
                      Document Guidelines
                    </h3>
                    <ul className="text-sm text-yellow-700 mt-2 space-y-1">
                      <li>• Ensure the document is clearly visible and well-lit</li>
                      <li>• All text should be readable and not blurred</li>
                      <li>• Document should be flat without any folds or tears</li>
                      <li>• File size should be less than 5MB</li>
                      <li>• Supported formats: JPG, PNG, WEBP</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Progress Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-white rounded-xl shadow-lg border border-gray-200 p-6"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Upload Progress</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {documentTypes.map((docType) => (
              <div key={docType.id} className="text-center">
                <div className={`w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center ${
                  state.documents[docType.id] 
                    ? 'bg-green-100 text-green-600' 
                    : 'bg-gray-100 text-gray-400'
                }`}>
                  {state.documents[docType.id] ? (
                    <CheckCircle className="h-6 w-6" />
                  ) : (
                    <span className="text-lg">{docType.icon}</span>
                  )}
                </div>
                <p className="text-sm font-medium text-gray-900">{docType.name}</p>
                <p className="text-xs text-gray-500">
                  {docType.required ? 'Required' : 'Optional'}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-8 flex flex-col sm:flex-row gap-4"
        >
          <button
            onClick={goBack}
            className="btn-secondary flex items-center justify-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Personal Info</span>
          </button>
          
          <button
            onClick={handleNext}
            disabled={uploadedDocsCount < totalRequiredDocs}
            className="btn-primary flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span>Continue to Face Verification</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default DocumentUpload;
