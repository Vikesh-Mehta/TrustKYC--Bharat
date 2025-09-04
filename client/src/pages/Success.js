import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  CheckCircle, 
  Download, 
  Share2, 
  ArrowRight,
  Trophy,
  Shield,
  Clock,
  Star
} from 'lucide-react';
import { useKYC } from '../context/KYCContext';
import toast from 'react-hot-toast';

const Success = () => {
  const navigate = useNavigate();
  const { state, actions } = useKYC();
  const [confetti, setConfetti] = useState(true);
  const [certificateUrl, setCertificateUrl] = useState(null);

  useEffect(() => {
    // Mark KYC as completed
    if (!state.isCompleted) {
      actions.completeKYC();
    }

    // Hide confetti after animation
    const timer = setTimeout(() => setConfetti(false), 3000);
    
    // Generate certificate
    generateCertificate();

    return () => clearTimeout(timer);
  }, []);

  const generateCertificate = async () => {
    try {
      // Simulate certificate generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock certificate URL
      setCertificateUrl('/api/certificate/download?id=12345');
    } catch (error) {
      console.error('Certificate generation failed:', error);
    }
  };

  const handleDownloadCertificate = () => {
    if (certificateUrl) {
      // In a real app, this would trigger the download
      toast.success('Certificate downloaded successfully!');
    } else {
      toast.error('Certificate is being generated. Please wait.');
    }
  };

  const handleShareKYC = () => {
    if (navigator.share) {
      navigator.share({
        title: 'TrustKYC Verification Complete',
        text: 'I have successfully completed my KYC verification with TrustKYC!',
        url: window.location.origin
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(window.location.origin);
      toast.success('Link copied to clipboard!');
    }
  };

  const goToDashboard = () => {
    navigate('/dashboard');
  };

  const startNewKYC = () => {
    actions.resetKYC();
    navigate('/kyc');
  };

  const stats = [
    {
      icon: <Clock className="h-6 w-6 text-blue-600" />,
      label: 'Completion Time',
      value: '4 min 32 sec',
      description: 'Average: 5 minutes'
    },
    {
      icon: <Shield className="h-6 w-6 text-green-600" />,
      label: 'Trust Score',
      value: `${state.trustScore}%`,
      description: 'Excellent rating'
    },
    {
      icon: <Trophy className="h-6 w-6 text-yellow-600" />,
      label: 'Verification Level',
      value: 'Gold',
      description: 'Highest tier'
    },
    {
      icon: <Star className="h-6 w-6 text-purple-600" />,
      label: 'Documents Verified',
      value: Object.keys(state.documents).filter(key => state.documents[key]).length,
      description: 'All required docs'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 py-8 relative overflow-hidden">
      {/* Confetti Animation */}
      {confetti && (
        <div className="fixed inset-0 pointer-events-none z-10">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3"
              style={{
                left: `${Math.random() * 100}%`,
                backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6'][Math.floor(Math.random() * 5)]
              }}
              initial={{ y: -100, rotate: 0 }}
              animate={{ 
                y: window.innerHeight + 100, 
                rotate: 360,
                x: [0, Math.random() * 100 - 50]
              }}
              transition={{
                duration: Math.random() * 3 + 2,
                ease: "easeOut",
                delay: Math.random() * 2
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Success Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
          className="bg-white rounded-2xl shadow-2xl border border-gray-200 p-8 text-center mb-8"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 300 }}
            className="w-24 h-24 bg-gradient-to-r from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <CheckCircle className="h-12 w-12 text-white" />
          </motion.div>

          {/* Success Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              🎉 KYC Verification Complete!
            </h1>
            <p className="text-xl text-gray-600 mb-2">
              Congratulations, {state.user.name}!
            </p>
            <p className="text-gray-500 mb-8">
              Your identity has been successfully verified and you're now ready to access all services.
            </p>
          </motion.div>

          {/* Trust Score Circle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="relative w-32 h-32 mx-auto mb-8"
          >
            <svg className="w-32 h-32 transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                className="text-gray-200"
              />
              <motion.circle
                cx="64"
                cy="64"
                r="56"
                stroke="currentColor"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 56}`}
                initial={{ strokeDashoffset: `${2 * Math.PI * 56}` }}
                animate={{ strokeDashoffset: `${2 * Math.PI * 56 * (1 - state.trustScore / 100)}` }}
                transition={{ delay: 0.8, duration: 1.5, ease: "easeOut" }}
                className="text-green-500"
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-gray-900">{state.trustScore}%</div>
                <div className="text-xs text-gray-500">Trust Score</div>
              </div>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              onClick={handleDownloadCertificate}
              disabled={!certificateUrl}
              className="btn-primary flex items-center space-x-2 disabled:opacity-50"
            >
              <Download className="h-4 w-4" />
              <span>Download Certificate</span>
            </button>
            
            <button
              onClick={handleShareKYC}
              className="btn-secondary flex items-center space-x-2"
            >
              <Share2 className="h-4 w-4" />
              <span>Share Achievement</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 + index * 0.1 }}
              className="bg-white rounded-lg shadow-lg border border-gray-200 p-4 text-center"
            >
              <div className="flex justify-center mb-2">{stat.icon}</div>
              <div className="text-xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm font-medium text-gray-700 mb-1">{stat.label}</div>
              <div className="text-xs text-gray-500">{stat.description}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* What's Next Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4 }}
          className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-8"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            What's Next?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Shield className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Access Services</h3>
              <p className="text-sm text-gray-600">
                Use your verified identity to access banking, investment, and other financial services instantly.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Stay Updated</h3>
              <p className="text-sm text-gray-600">
                Monitor your verification status and receive notifications about document renewals.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <Star className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Earn Rewards</h3>
              <p className="text-sm text-gray-600">
                Maintain your verification status and earn rewards for being a trusted user in our ecosystem.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Navigation Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={goToDashboard}
            className="btn-primary flex items-center space-x-2"
          >
            <span>Go to Dashboard</span>
            <ArrowRight className="h-4 w-4" />
          </button>
          
          <button
            onClick={startNewKYC}
            className="btn-secondary"
          >
            Start New Verification
          </button>
        </motion.div>

        {/* Thank You Message */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="text-center mt-8 p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg border border-blue-200"
        >
          <h3 className="font-semibold text-gray-900 mb-2">
            Thank you for choosing TrustKYC! 🙏
          </h3>
          <p className="text-gray-600 text-sm">
            You're now part of the Digital India revolution. 
            Your trust and security are our top priorities.
          </p>
          <p className="text-gray-500 text-xs mt-2">
            आपका भरोसा हमारी जिम्मेदारी है
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Success;
