import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Loader2 } from 'lucide-react';

const LoadingScreen = () => {
  const loadingSteps = [
    'Setting up secure environment...',
    'Loading verification modules...',
    'Initializing camera systems...',
    'Connecting to government databases...',
    'Ready to start KYC!'
  ];

  const [currentStep, setCurrentStep] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => (prev + 1) % loadingSteps.length);
    }, 600);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 flex items-center justify-center">
      <div className="text-center space-y-8 max-w-md mx-auto px-6">
        {/* Logo Animation */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, type: "spring", stiffness: 200 }}
          className="mx-auto"
        >
          <div className="relative">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 mx-auto bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center"
            >
              <Shield className="h-10 w-10 text-white" />
            </motion.div>
            
            {/* Pulsing ring */}
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 w-20 h-20 mx-auto border-4 border-blue-300 rounded-full opacity-30"
            />
          </div>
        </motion.div>

        {/* App Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">TrustKYC</h1>
          <p className="text-lg text-gray-600">भारत के लिए डिजिटल KYC</p>
        </motion.div>

        {/* Loading Progress */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="space-y-4"
        >
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / loadingSteps.length) * 100}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-blue-500 to-green-500 rounded-full"
            />
          </div>

          {/* Loading Text */}
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex items-center justify-center space-x-2"
          >
            <Loader2 className="h-4 w-4 animate-spin text-blue-600" />
            <span className="text-sm text-gray-600">{loadingSteps[currentStep]}</span>
          </motion.div>
        </motion.div>

        {/* Features Preview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="grid grid-cols-2 gap-4 text-center"
        >
          <div className="bg-white/50 backdrop-blur-sm rounded-lg p-3 border border-white/20">
            <div className="text-2xl mb-1">🔒</div>
            <p className="text-xs text-gray-600">Secure</p>
          </div>
          <div className="bg-white/50 backdrop-blur-sm rounded-lg p-3 border border-white/20">
            <div className="text-2xl mb-1">⚡</div>
            <p className="text-xs text-gray-600">Fast</p>
          </div>
          <div className="bg-white/50 backdrop-blur-sm rounded-lg p-3 border border-white/20">
            <div className="text-2xl mb-1">📱</div>
            <p className="text-xs text-gray-600">Mobile-First</p>
          </div>
          <div className="bg-white/50 backdrop-blur-sm rounded-lg p-3 border border-white/20">
            <div className="text-2xl mb-1">🌐</div>
            <p className="text-xs text-gray-600">Offline Ready</p>
          </div>
        </motion.div>

        {/* Loading Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="text-xs text-gray-500"
        >
          Optimized for low-end devices • Works on 2G networks
        </motion.div>
      </div>
    </div>
  );
};

export default LoadingScreen;
