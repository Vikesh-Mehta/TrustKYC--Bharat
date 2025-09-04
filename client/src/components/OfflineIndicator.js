import React from 'react';
import { motion } from 'framer-motion';
import { WifiOff, RefreshCw } from 'lucide-react';

const OfflineIndicator = () => {
  return (
    <motion.div
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      exit={{ y: -100 }}
      className="fixed top-16 left-0 right-0 bg-yellow-500 text-yellow-900 z-40"
    >
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-center space-x-3">
          <WifiOff className="h-5 w-5" />
          <span className="font-medium text-sm">
            You're offline. Some features may be limited.
          </span>
          <button 
            onClick={() => window.location.reload()}
            className="flex items-center space-x-1 bg-yellow-600 hover:bg-yellow-700 text-yellow-100 px-3 py-1 rounded text-xs font-medium transition-colors duration-200"
          >
            <RefreshCw className="h-3 w-3" />
            <span>Retry</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default OfflineIndicator;
