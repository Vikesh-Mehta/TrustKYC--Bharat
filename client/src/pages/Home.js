import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Smartphone, 
  Zap, 
  Users, 
  CheckCircle, 
  ArrowRight, 
  Star,
  Globe,
  Clock,
  Award
} from 'lucide-react';
import { useKYC } from '../context/KYCContext';

const Home = () => {
  const { state } = useKYC();

  const features = [
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: 'Bank-Grade Security',
      description: 'End-to-end encryption with government-approved security standards',
      hindi: 'बैंक-स्तरीय सुरक्षा'
    },
    {
      icon: <Smartphone className="h-8 w-8 text-green-600" />,
      title: 'Mobile-First Design',
      description: 'Optimized for low-end smartphones and limited data connectivity',
      hindi: 'मोबाइल-फर्स्ट डिज़ाइन'
    },
    {
      icon: <Zap className="h-8 w-8 text-yellow-600" />,
      title: 'Lightning Fast',
      description: 'Complete KYC verification in under 5 minutes',
      hindi: 'तेज़ और सरल'
    },
    {
      icon: <Globe className="h-8 w-8 text-purple-600" />,
      title: 'Offline Support',
      description: 'Continue verification even with poor network connectivity',
      hindi: 'ऑफ़लाइन सपोर्ट'
    }
  ];

  const supportedDocuments = [
    { name: 'Aadhaar Card', icon: '🆔', required: true },
    { name: 'PAN Card', icon: '📄', required: true },
    { name: 'Driving License', icon: '🚗', required: false },
    { name: 'Voter ID', icon: '🗳️', required: false },
    { name: 'Passport', icon: '📘', required: false },
  ];

  const stats = [
    { number: '5M+', label: 'Verified Users', hindi: 'सत्यापित उपयोगकर्ता' },
    { number: '99.9%', label: 'Success Rate', hindi: 'सफलता दर' },
    { number: '<3 min', label: 'Average Time', hindi: 'औसत समय' },
    { number: '28', label: 'States Covered', hindi: 'राज्य कवर' },
  ];

  const testimonials = [
    {
      name: 'Rahul Kumar',
      location: 'Bihar',
      text: 'बहुत आसान है! मैंने घर बैठे ही अपना KYC पूरा किया।',
      rating: 5
    },
    {
      name: 'Priya Sharma',
      location: 'Rajasthan',
      text: 'Fast and secure. Works perfectly on my basic smartphone.',
      rating: 5
    },
    {
      name: 'Suresh Patel',
      location: 'Gujarat',
      text: 'Voice assistant helped me complete without any confusion.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                <span className="text-gradient">Digital KYC</span>
                <br />
                <span className="text-gray-700">भारत के लिए</span>
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Secure, fast, and accessible KYC verification designed for every Indian. 
                Complete your verification in minutes, not hours.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link to="/kyc">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary flex items-center space-x-2"
                  >
                    <span>Start KYC Now</span>
                    <ArrowRight className="h-5 w-5" />
                  </motion.button>
                </Link>
                
                <button className="btn-secondary">
                  Watch Demo
                </button>
              </div>

              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <CheckCircle className="h-5 w-5 text-green-600" />
                  <span>Government Approved</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Shield className="h-5 w-5 text-blue-600" />
                  <span>ISO 27001 Certified</span>
                </div>
              </div>
            </motion.div>

            {/* Right Content - Demo/Visual */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-200">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">KYC Progress</h3>
                  <p className="text-gray-600">Your verification status</p>
                </div>

                {/* Progress Ring */}
                <div className="relative w-32 h-32 mx-auto mb-6">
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
                    <circle
                      cx="64"
                      cy="64"
                      r="56"
                      stroke="currentColor"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${2 * Math.PI * 56}`}
                      strokeDashoffset={`${2 * Math.PI * 56 * (1 - state.trustScore / 100)}`}
                      className="text-blue-600 transition-all duration-1000 ease-out"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl font-bold text-gray-900">{state.trustScore}%</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    { label: 'Personal Info', completed: state.user.name && state.user.email },
                    { label: 'Document Upload', completed: state.documents.aadhaar || state.documents.pan },
                    { label: 'Face Verification', completed: state.faceVerification.isCompleted },
                  ].map((step, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        step.completed ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {step.completed ? <CheckCircle className="h-4 w-4" /> : <Clock className="h-4 w-4" />}
                      </div>
                      <span className={`text-sm ${step.completed ? 'text-gray-900' : 'text-gray-500'}`}>
                        {step.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl lg:text-4xl font-bold text-blue-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300">{stat.label}</div>
                <div className="text-xs text-gray-400">{stat.hindi}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose TrustKYC?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built specifically for India's diverse digital landscape, 
              ensuring everyone can complete KYC regardless of their device or location.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card hover:shadow-2xl transition-all duration-300"
              >
                <div className="text-center">
                  <div className="mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-2">{feature.description}</p>
                  <p className="text-blue-600 text-sm font-medium">{feature.hindi}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Documents */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Supported Documents
            </h2>
            <p className="text-gray-600">
              We support all major Indian identity documents
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {supportedDocuments.map((doc, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg p-6 text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-4xl mb-3">{doc.icon}</div>
                <h3 className="font-medium text-gray-900 mb-1">{doc.name}</h3>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  doc.required 
                    ? 'bg-red-100 text-red-600' 
                    : 'bg-green-100 text-green-600'
                }`}>
                  {doc.required ? 'Required' : 'Optional'}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              What Our Users Say
            </h2>
            <p className="text-gray-600">
              Trusted by millions across India
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-gray-50 rounded-lg p-6"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">{testimonial.text}</p>
                <div>
                  <p className="font-medium text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-green-600 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Get Verified?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join millions of Indians who trust TrustKYC for their digital identity verification.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/kyc">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-blue-600 hover:bg-gray-100 font-semibold py-3 px-8 rounded-lg transition-all duration-200 flex items-center space-x-2"
                >
                  <span>Start KYC Verification</span>
                  <ArrowRight className="h-5 w-5" />
                </motion.button>
              </Link>
              
              <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-semibold py-3 px-8 rounded-lg transition-all duration-200">
                Learn More
              </button>
            </div>

            <p className="mt-6 text-sm opacity-75">
              No credit card required • Complete in 5 minutes • Bank-grade security
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
