import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Webcam from 'react-webcam';
import { 
  Camera, 
  RotateCcw, 
  CheckCircle, 
  ArrowRight, 
  ArrowLeft,
  AlertTriangle,
  User,
  Eye,
  Zap
} from 'lucide-react';
import { useKYC } from '../context/KYCContext';
import { useCamera } from '../hooks/useCamera';
import toast from 'react-hot-toast';

const FaceVerification = () => {
  const navigate = useNavigate();
  const { state, actions } = useKYC();
  const webcamRef = useRef(null);
  const [capturedImage, setCapturedImage] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState('instructions'); // instructions, capture, liveness, verify
  const [livenessInstructions, setLivenessInstructions] = useState([]);
  const [currentInstruction, setCurrentInstruction] = useState(0);
  const [verificationResult, setVerificationResult] = useState(null);

  const { stream, isSupported, error, startCamera, stopCamera } = useCamera();

  const livenessSteps = [
    { 
      id: 'center',
      instruction: 'Look straight at the camera',
      hindi: 'कैमरा की तरफ सीधे देखें',
      icon: <Eye className="h-6 w-6" />
    },
    { 
      id: 'smile',
      instruction: 'Please smile',
      hindi: 'कृपया मुस्कुराएं',
      icon: '😊'
    },
    { 
      id: 'blink',
      instruction: 'Blink your eyes twice',
      hindi: 'अपनी आंखें दो बार झपकाएं',
      icon: '👁️'
    },
    { 
      id: 'nod',
      instruction: 'Nod your head up and down',
      hindi: 'अपना सिर ऊपर-नीचे हिलाएं',
      icon: '↕️'
    }
  ];

  useEffect(() => {
    if (currentStep === 'capture' && !stream) {
      initializeCamera();
    }
    
    return () => {
      stopCamera();
    };
  }, [currentStep]);

  const initializeCamera = async () => {
    try {
      await startCamera({
        video: {
          width: 640,
          height: 480,
          facingMode: 'user'
        },
        audio: false
      });
    } catch (err) {
      toast.error('Unable to access camera. Please check permissions.');
      console.error('Camera error:', err);
    }
  };

  const startLivenessDetection = () => {
    setCurrentStep('liveness');
    setLivenessInstructions(livenessSteps);
    setCurrentInstruction(0);
    
    // Simulate liveness detection progress
    const timer = setInterval(() => {
      setCurrentInstruction(prev => {
        if (prev >= livenessSteps.length - 1) {
          clearInterval(timer);
          setTimeout(() => {
            setCurrentStep('verify');
            performFaceVerification();
          }, 1000);
          return prev;
        }
        return prev + 1;
      });
    }, 3000);
  };

  const capturePhoto = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setCapturedImage(imageSrc);
    startLivenessDetection();
  };

  const retakePhoto = () => {
    setCapturedImage(null);
    setCurrentStep('capture');
    setCurrentInstruction(0);
  };

  const performFaceVerification = async () => {
    setIsProcessing(true);
    
    try {
      // Simulate face verification API call
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Mock verification results
      const mockResult = {
        faceMatch: Math.random() > 0.1, // 90% success rate
        livenessScore: 0.95,
        faceMatchScore: 0.92,
        confidence: 0.89
      };
      
      setVerificationResult(mockResult);
      
      if (mockResult.faceMatch) {
        // Update KYC state
        actions.setFaceVerification({
          isCompleted: true,
          livenessScore: mockResult.livenessScore,
          faceMatchScore: mockResult.faceMatchScore,
          capturedImage: capturedImage,
          verifiedAt: new Date()
        });
        
        toast.success('Face verification completed successfully!');
        actions.setCurrentStep(3);
        
        // Navigate to success page after a delay
        setTimeout(() => {
          navigate('/success');
        }, 2000);
      } else {
        toast.error('Face verification failed. Please try again.');
        setCurrentStep('capture');
      }
      
    } catch (error) {
      toast.error('Verification failed. Please try again.');
      console.error('Face verification error:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const goBack = () => {
    navigate('/document-upload');
  };

  if (!isSupported) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center max-w-md">
          <AlertTriangle className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Camera Not Supported</h2>
          <p className="text-gray-600 mb-6">
            Your device doesn't support camera access. Please use a different device or contact support.
          </p>
          <button onClick={goBack} className="btn-primary">
            Go Back
          </button>
        </div>
      </div>
    );
  }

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
            Face Verification
          </h1>
          <p className="text-gray-600">
            Complete your identity verification with facial recognition
          </p>
        </motion.div>

        {/* Instructions Step */}
        {currentStep === 'instructions' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center"
          >
            <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <User className="h-10 w-10 text-white" />
            </div>
            
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Ready for Face Verification?
            </h2>
            
            <div className="space-y-4 mb-8 text-left max-w-md mx-auto">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-gray-700">Ensure good lighting on your face</p>
                  <p className="text-sm text-gray-500">अपने चेहरे पर अच्छी रोशनी सुनिश्चित करें</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-gray-700">Look directly at the camera</p>
                  <p className="text-sm text-gray-500">कैमरे की तरफ सीधे देखें</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-gray-700">Remove glasses and hats if possible</p>
                  <p className="text-sm text-gray-500">यदि संभव हो तो चश्मा और टोपी हटा दें</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                <div>
                  <p className="text-gray-700">Stay still during the process</p>
                  <p className="text-sm text-gray-500">प्रक्रिया के दौरान स्थिर रहें</p>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => setCurrentStep('capture')}
              className="btn-primary flex items-center space-x-2 mx-auto"
            >
              <Camera className="h-4 w-4" />
              <span>Start Camera</span>
            </button>
          </motion.div>
        )}

        {/* Camera Capture Step */}
        {currentStep === 'capture' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg border border-gray-200 p-8"
          >
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Position Your Face
              </h2>
              <p className="text-gray-600">
                Center your face in the oval and take a clear photo
              </p>
            </div>

            <div className="relative max-w-md mx-auto">
              {!capturedImage ? (
                <div className="relative">
                  <Webcam
                    ref={webcamRef}
                    audio={false}
                    screenshotFormat="image/jpeg"
                    className="w-full rounded-lg"
                    videoConstraints={{
                      width: 640,
                      height: 480,
                      facingMode: 'user'
                    }}
                  />
                  
                  {/* Face Overlay */}
                  <div className="face-overlay" />
                  
                  {/* Capture Button */}
                  <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={capturePhoto}
                      className="w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center border-4 border-blue-600"
                    >
                      <Camera className="h-6 w-6 text-blue-600" />
                    </motion.button>
                  </div>
                </div>
              ) : (
                <div className="text-center">
                  <img
                    src={capturedImage}
                    alt="Captured"
                    className="w-full rounded-lg mb-4"
                  />
                  <button
                    onClick={retakePhoto}
                    className="btn-secondary flex items-center space-x-2 mx-auto"
                  >
                    <RotateCcw className="h-4 w-4" />
                    <span>Retake Photo</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* Liveness Detection Step */}
        {currentStep === 'liveness' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center"
          >
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              Liveness Detection
            </h2>
            
            <div className="max-w-md mx-auto">
              <div className="mb-8">
                <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  {typeof livenessSteps[currentInstruction]?.icon === 'string' ? (
                    <span className="text-3xl">{livenessSteps[currentInstruction]?.icon}</span>
                  ) : (
                    <div className="text-blue-600">{livenessSteps[currentInstruction]?.icon}</div>
                  )}
                </div>
                
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {livenessSteps[currentInstruction]?.instruction}
                </h3>
                <p className="text-gray-600">
                  {livenessSteps[currentInstruction]?.hindi}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="progress-bar mb-4">
                <motion.div
                  className="progress-fill"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentInstruction + 1) / livenessSteps.length) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              
              <p className="text-sm text-gray-500">
                Step {currentInstruction + 1} of {livenessSteps.length}
              </p>
            </div>
          </motion.div>
        )}

        {/* Verification Step */}
        {currentStep === 'verify' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center"
          >
            {isProcessing ? (
              <div className="space-y-6">
                <div className="w-20 h-20 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto" />
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 mb-2">
                    Verifying Your Identity
                  </h2>
                  <p className="text-gray-600">
                    Please wait while we process your verification...
                  </p>
                </div>
              </div>
            ) : verificationResult ? (
              <div className="space-y-6">
                {verificationResult.faceMatch ? (
                  <>
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto"
                    >
                      <CheckCircle className="h-10 w-10 text-green-600" />
                    </motion.div>
                    <div>
                      <h2 className="text-xl font-semibold text-green-900 mb-2">
                        Verification Successful!
                      </h2>
                      <p className="text-gray-600 mb-4">
                        Your identity has been verified successfully
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto text-sm">
                        <div className="bg-gray-50 rounded-lg p-3">
                          <p className="text-gray-500">Face Match</p>
                          <p className="font-semibold text-gray-900">
                            {Math.round(verificationResult.faceMatchScore * 100)}%
                          </p>
                        </div>
                        <div className="bg-gray-50 rounded-lg p-3">
                          <p className="text-gray-500">Liveness</p>
                          <p className="font-semibold text-gray-900">
                            {Math.round(verificationResult.livenessScore * 100)}%
                          </p>
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-20 w-20 text-red-500 mx-auto" />
                    <div>
                      <h2 className="text-xl font-semibold text-red-900 mb-2">
                        Verification Failed
                      </h2>
                      <p className="text-gray-600">
                        Unable to verify your identity. Please try again.
                      </p>
                    </div>
                  </>
                )}
              </div>
            ) : null}
          </motion.div>
        )}

        {/* Action Buttons */}
        {(currentStep === 'instructions' || (currentStep === 'verify' && !isProcessing)) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={goBack}
              className="btn-secondary flex items-center justify-center space-x-2"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Documents</span>
            </button>
            
            {verificationResult?.faceMatch && (
              <button
                onClick={() => navigate('/success')}
                className="btn-primary flex items-center justify-center space-x-2"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default FaceVerification;
