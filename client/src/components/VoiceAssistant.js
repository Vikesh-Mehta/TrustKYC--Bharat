import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, MessageCircle, X, Volume2 } from 'lucide-react';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';
import toast from 'react-hot-toast';

const VoiceAssistant = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'assistant',
      text: 'नमस्ते! मैं आपकी KYC प्रक्रिया में मदद करूंगा। आप मुझसे हिंदी या अंग्रेजी में बात कर सकते हैं।',
      timestamp: new Date(),
    }
  ]);
  const [currentLanguage, setCurrentLanguage] = useState('hi-IN');

  const {
    isListening,
    transcript,
    isSupported,
    startListening,
    stopListening,
    speak,
  } = useVoiceRecognition();

  // Handle voice commands
  useEffect(() => {
    if (transcript) {
      handleVoiceCommand(transcript);
    }
  }, [transcript]);

  const handleVoiceCommand = async (command) => {
    const lowerCommand = command.toLowerCase();
    
    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: command,
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);

    // Process command and generate response
    let response = '';
    
    if (lowerCommand.includes('help') || lowerCommand.includes('मदद')) {
      response = 'मैं आपकी KYC प्रक्रिया में मदद कर सकता हूं। आप मुझसे दस्तावेज़ों के बारे में पूछ सकते हैं या चेहरे की पहचान के बारे में जान सकते हैं।';
    } else if (lowerCommand.includes('document') || lowerCommand.includes('दस्तावेज़')) {
      response = 'KYC के लिए आपको आधार कार्ड, PAN कार्ड, ड्राइविंग लाइसेंस या वोटर ID की जरूरत होगी। कौन सा दस्तावेज़ अपलोड करना चाहते हैं?';
    } else if (lowerCommand.includes('face') || lowerCommand.includes('चेहरा')) {
      response = 'चेहरे की पहचान के लिए कैमरा सामने रखें और स्पष्ट रूप से दिखाई दें। मैं आपको गाइड करूंगा।';
    } else if (lowerCommand.includes('start') || lowerCommand.includes('शुरू')) {
      response = 'चलिए KYC शुरू करते हैं! पहले अपनी बुनियादी जानकारी भरें।';
    } else {
      response = 'मुझे समझ नहीं आया। कृपया फिर से कहें या मदद के लिए "मदद" कहें।';
    }

    // Add assistant response
    const assistantMessage = {
      id: Date.now() + 1,
      type: 'assistant',
      text: response,
      timestamp: new Date(),
    };

    setTimeout(() => {
      setMessages(prev => [...prev, assistantMessage]);
      speak(response, currentLanguage);
    }, 1000);
  };

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const toggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      if (isSupported) {
        startListening();
      } else {
        toast.error('Voice recognition is not supported on this device');
      }
    }
  };

  const speakMessage = (text) => {
    speak(text, currentLanguage);
  };

  if (!isSupported) {
    return null; // Don't render if not supported
  }

  return (
    <>
      {/* Floating Voice Button */}
      <motion.button
        className={`voice-button ${isListening ? 'listening' : ''}`}
        onClick={toggleExpanded}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <MessageCircle className="h-6 w-6" />
      </motion.button>

      {/* Expanded Chat Interface */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-24 right-6 w-80 h-96 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center">
                  <MessageCircle className="h-4 w-4 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">AI Assistant</h3>
                  <p className="text-xs text-gray-500">Voice & Chat Support</p>
                </div>
              </div>
              <button
                onClick={toggleExpanded}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors duration-200"
              >
                <X className="h-4 w-4 text-gray-500" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                      message.type === 'user'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-900'
                    }`}
                  >
                    <p>{message.text}</p>
                    {message.type === 'assistant' && (
                      <button
                        onClick={() => speakMessage(message.text)}
                        className="mt-2 p-1 hover:bg-gray-200 rounded-full transition-colors duration-200"
                      >
                        <Volume2 className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Controls */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center space-x-3">
                <button
                  onClick={toggleListening}
                  className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-medium transition-all duration-200 ${
                    isListening
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                  <span>{isListening ? 'Stop' : 'Talk'}</span>
                </button>
                
                <select
                  value={currentLanguage}
                  onChange={(e) => setCurrentLanguage(e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="hi-IN">हिंदी</option>
                  <option value="en-IN">English</option>
                  <option value="ta-IN">தமிழ்</option>
                  <option value="te-IN">తెలుగు</option>
                </select>
              </div>
              
              {isListening && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-2 text-center"
                >
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-xs text-gray-600">Listening...</span>
                  </div>
                </motion.div>
              )}

              {transcript && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 p-2 bg-gray-50 rounded-lg"
                >
                  <p className="text-xs text-gray-700">{transcript}</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default VoiceAssistant;
