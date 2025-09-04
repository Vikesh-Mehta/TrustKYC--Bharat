import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import toast from 'react-hot-toast';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import LoadingScreen from './components/LoadingScreen';
import OfflineIndicator from './components/OfflineIndicator';
import VoiceAssistant from './components/VoiceAssistant';

// Pages
import Home from './pages/Home';
import KYCFlow from './pages/KYCFlow';
import DocumentUpload from './pages/DocumentUpload';
import FaceVerification from './pages/FaceVerification';
import Success from './pages/Success';
import Dashboard from './pages/Dashboard';

// Hooks
import { useKYC } from './context/KYCContext';
import { useNetworkStatus } from './hooks/useNetworkStatus';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { state } = useKYC();
  const isOnline = useNetworkStatus();

  useEffect(() => {
    // Simulate app initialization
    const initializeApp = async () => {
      try {
        // Check if service worker is supported
        if ('serviceWorker' in navigator) {
          await navigator.serviceWorker.register('/sw.js');
        }
        
        // Simulate loading time for better UX
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        setIsLoading(false);
      } catch (error) {
        console.error('App initialization failed:', error);
        setIsLoading(false);
      }
    };

    initializeApp();
  }, []);

  useEffect(() => {
    // Handle online/offline status
    if (!isOnline) {
      toast.error('You are offline. Some features may be limited.', {
        duration: 5000,
      });
    } else if (isOnline && !isLoading) {
      toast.success('Connection restored!', {
        duration: 3000,
      });
    }
  }, [isOnline, isLoading]);

  if (isLoading) {
    return <LoadingScreen />;
  }

  return (
    <Router>
      <div className="App min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {!isOnline && <OfflineIndicator />}
        
        <Header />
        
        <AnimatePresence mode="wait">
          <motion.main 
            className="flex-1 pt-16 pb-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/kyc" element={<KYCFlow />} />
              <Route path="/document-upload" element={<DocumentUpload />} />
              <Route path="/face-verification" element={<FaceVerification />} />
              <Route path="/success" element={<Success />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </motion.main>
        </AnimatePresence>
        
        <Footer />
        <VoiceAssistant />
      </div>
    </Router>
  );
}

export default App;
