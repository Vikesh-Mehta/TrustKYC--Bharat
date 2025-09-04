import React from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Shield, 
  FileText, 
  Calendar,
  Download,
  Edit,
  Trash2,
  Plus,
  CheckCircle,
  AlertTriangle,
  Eye
} from 'lucide-react';
import { useKYC } from '../context/KYCContext';

const Dashboard = () => {
  const { state, actions } = useKYC();

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getDocumentStatus = (docType) => {
    const doc = state.documents[docType];
    if (!doc) return { status: 'not_uploaded', color: 'gray', text: 'Not Uploaded' };
    if (doc.ocrData?.isValid) return { status: 'verified', color: 'green', text: 'Verified' };
    return { status: 'pending', color: 'yellow', text: 'Pending' };
  };

  const documentTypes = [
    { id: 'aadhaar', name: 'Aadhaar Card', icon: '🆔' },
    { id: 'pan', name: 'PAN Card', icon: '📄' },
    { id: 'drivingLicense', name: 'Driving License', icon: '🚗' },
    { id: 'voterId', name: 'Voter ID', icon: '🗳️' },
  ];

  const activities = [
    {
      id: 1,
      action: 'KYC Verification Completed',
      timestamp: new Date(),
      status: 'success',
      description: 'All documents verified successfully'
    },
    {
      id: 2,
      action: 'Face Verification Completed',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      status: 'success',
      description: 'Liveness and face match confirmed'
    },
    {
      id: 3,
      action: 'Document Upload',
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      status: 'success',
      description: 'Aadhaar and PAN cards uploaded'
    },
    {
      id: 4,
      action: 'Profile Created',
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      status: 'info',
      description: 'Personal information added'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {state.user.name || 'User'}!
          </h1>
          <p className="text-gray-600">
            Manage your KYC verification and documents from your dashboard
          </p>
        </motion.div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Trust Score */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Trust Score</h3>
              <Shield className="h-6 w-6 text-blue-600" />
            </div>
            <div className="relative w-20 h-20 mx-auto mb-4">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="none"
                  className="text-gray-200"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="currentColor"
                  strokeWidth="6"
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 36}`}
                  strokeDashoffset={`${2 * Math.PI * 36 * (1 - state.trustScore / 100)}`}
                  className="text-blue-600 transition-all duration-1000"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-bold text-gray-900">{state.trustScore}%</span>
              </div>
            </div>
            <p className="text-center text-sm text-gray-600">Excellent Rating</p>
          </motion.div>

          {/* KYC Status */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">KYC Status</h3>
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-2">Verified</div>
              <p className="text-sm text-gray-600">
                Completed on {formatDate(new Date())}
              </p>
            </div>
          </motion.div>

          {/* Documents */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Documents</h3>
              <FileText className="h-6 w-6 text-purple-600" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 mb-2">
                {Object.keys(state.documents).filter(key => state.documents[key]).length}
              </div>
              <p className="text-sm text-gray-600">Uploaded & Verified</p>
            </div>
          </motion.div>

          {/* Last Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl shadow-lg border border-gray-200 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Last Activity</h3>
              <Calendar className="h-6 w-6 text-orange-600" />
            </div>
            <div className="text-center">
              <div className="text-sm font-medium text-gray-900 mb-1">
                KYC Completed
              </div>
              <p className="text-xs text-gray-600">
                {formatDate(new Date())}
              </p>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Personal Information */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Personal Information</h2>
                <button className="text-blue-600 hover:text-blue-700">
                  <Edit className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <User className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{state.user.name}</p>
                    <p className="text-xs text-gray-500">Full Name</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="h-5 w-5 text-gray-400 flex items-center justify-center">@</div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{state.user.email}</p>
                    <p className="text-xs text-gray-500">Email Address</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="h-5 w-5 text-gray-400 flex items-center justify-center">📱</div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{state.user.phone}</p>
                    <p className="text-xs text-gray-500">Mobile Number</p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="h-5 w-5 text-gray-400 flex items-center justify-center mt-0.5">📍</div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{state.user.address}</p>
                    <p className="text-xs text-gray-500">Address</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Documents and Activity */}
          <div className="lg:col-span-2 space-y-8">
            {/* Documents Section */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="bg-white rounded-xl shadow-lg border border-gray-200 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Document Management</h2>
                <button className="btn-primary flex items-center space-x-2 text-sm">
                  <Plus className="h-4 w-4" />
                  <span>Add Document</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {documentTypes.map((docType) => {
                  const status = getDocumentStatus(docType.id);
                  const doc = state.documents[docType.id];
                  
                  return (
                    <div key={docType.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">{docType.icon}</span>
                          <div>
                            <h3 className="font-medium text-gray-900">{docType.name}</h3>
                            <p className="text-xs text-gray-500">
                              {doc ? formatDate(doc.uploadedAt) : 'Not uploaded'}
                            </p>
                          </div>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          status.color === 'green' 
                            ? 'bg-green-100 text-green-600'
                            : status.color === 'yellow'
                            ? 'bg-yellow-100 text-yellow-600'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {status.text}
                        </span>
                      </div>

                      {doc && (
                        <div className="flex items-center space-x-2 text-xs">
                          <button className="text-blue-600 hover:text-blue-700 flex items-center space-x-1">
                            <Eye className="h-3 w-3" />
                            <span>View</span>
                          </button>
                          <button className="text-green-600 hover:text-green-700 flex items-center space-x-1">
                            <Download className="h-3 w-3" />
                            <span>Download</span>
                          </button>
                          <button className="text-red-600 hover:text-red-700 flex items-center space-x-1">
                            <Trash2 className="h-3 w-3" />
                            <span>Remove</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-white rounded-xl shadow-lg border border-gray-200 p-6"
            >
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
              
              <div className="space-y-4">
                {activities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3 pb-4 border-b border-gray-100 last:border-b-0">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activity.status === 'success' 
                        ? 'bg-green-100'
                        : activity.status === 'warning'
                        ? 'bg-yellow-100'
                        : 'bg-blue-100'
                    }`}>
                      {activity.status === 'success' ? (
                        <CheckCircle className="h-4 w-4 text-green-600" />
                      ) : activity.status === 'warning' ? (
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      ) : (
                        <User className="h-4 w-4 text-blue-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.action}</p>
                      <p className="text-sm text-gray-600">{activity.description}</p>
                      <p className="text-xs text-gray-500 mt-1">
                        {formatDate(activity.timestamp)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
