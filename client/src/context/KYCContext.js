import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Initial state
const initialState = {
  currentStep: 0,
  isCompleted: false,
  user: {
    name: '',
    email: '',
    phone: '',
    address: '',
  },
  documents: {
    aadhaar: null,
    pan: null,
    drivingLicense: null,
    voterId: null,
  },
  faceVerification: {
    isCompleted: false,
    livenessScore: 0,
    faceMatchScore: 0,
  },
  trustScore: 0,
  errors: [],
  isLoading: false,
  offlineData: [],
};

// Action types
export const KYC_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_CURRENT_STEP: 'SET_CURRENT_STEP',
  UPDATE_USER: 'UPDATE_USER',
  ADD_DOCUMENT: 'ADD_DOCUMENT',
  REMOVE_DOCUMENT: 'REMOVE_DOCUMENT',
  SET_FACE_VERIFICATION: 'SET_FACE_VERIFICATION',
  UPDATE_TRUST_SCORE: 'UPDATE_TRUST_SCORE',
  ADD_ERROR: 'ADD_ERROR',
  CLEAR_ERRORS: 'CLEAR_ERRORS',
  COMPLETE_KYC: 'COMPLETE_KYC',
  RESET_KYC: 'RESET_KYC',
  ADD_OFFLINE_DATA: 'ADD_OFFLINE_DATA',
  SYNC_OFFLINE_DATA: 'SYNC_OFFLINE_DATA',
};

// Reducer function
function kycReducer(state, action) {
  switch (action.type) {
    case KYC_ACTIONS.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };

    case KYC_ACTIONS.SET_CURRENT_STEP:
      return {
        ...state,
        currentStep: action.payload,
      };

    case KYC_ACTIONS.UPDATE_USER:
      return {
        ...state,
        user: {
          ...state.user,
          ...action.payload,
        },
      };

    case KYC_ACTIONS.ADD_DOCUMENT:
      return {
        ...state,
        documents: {
          ...state.documents,
          [action.payload.type]: action.payload.data,
        },
      };

    case KYC_ACTIONS.REMOVE_DOCUMENT:
      return {
        ...state,
        documents: {
          ...state.documents,
          [action.payload]: null,
        },
      };

    case KYC_ACTIONS.SET_FACE_VERIFICATION:
      return {
        ...state,
        faceVerification: {
          ...state.faceVerification,
          ...action.payload,
        },
      };

    case KYC_ACTIONS.UPDATE_TRUST_SCORE:
      return {
        ...state,
        trustScore: Math.min(100, Math.max(0, action.payload)),
      };

    case KYC_ACTIONS.ADD_ERROR:
      return {
        ...state,
        errors: [...state.errors, action.payload],
      };

    case KYC_ACTIONS.CLEAR_ERRORS:
      return {
        ...state,
        errors: [],
      };

    case KYC_ACTIONS.COMPLETE_KYC:
      return {
        ...state,
        isCompleted: true,
        currentStep: 5,
        trustScore: 100,
      };

    case KYC_ACTIONS.RESET_KYC:
      return initialState;

    case KYC_ACTIONS.ADD_OFFLINE_DATA:
      return {
        ...state,
        offlineData: [...state.offlineData, action.payload],
      };

    case KYC_ACTIONS.SYNC_OFFLINE_DATA:
      return {
        ...state,
        offlineData: [],
      };

    default:
      return state;
  }
}

// Create context
const KYCContext = createContext();

// Custom hook to use KYC context
export const useKYC = () => {
  const context = useContext(KYCContext);
  if (!context) {
    throw new Error('useKYC must be used within a KYCProvider');
  }
  return context;
};

// KYC Provider component
export const KYCProvider = ({ children }) => {
  const [state, dispatch] = useReducer(kycReducer, initialState);

  // Load saved state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('kycState');
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        // Merge saved state with initial state
        Object.keys(parsedState).forEach(key => {
          if (key === 'user') {
            dispatch({ type: KYC_ACTIONS.UPDATE_USER, payload: parsedState[key] });
          } else if (key === 'documents') {
            Object.entries(parsedState[key]).forEach(([docType, docData]) => {
              if (docData) {
                dispatch({ 
                  type: KYC_ACTIONS.ADD_DOCUMENT, 
                  payload: { type: docType, data: docData } 
                });
              }
            });
          } else if (key === 'currentStep') {
            dispatch({ type: KYC_ACTIONS.SET_CURRENT_STEP, payload: parsedState[key] });
          } else if (key === 'trustScore') {
            dispatch({ type: KYC_ACTIONS.UPDATE_TRUST_SCORE, payload: parsedState[key] });
          }
        });
      } catch (error) {
        console.error('Failed to load saved KYC state:', error);
      }
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    const stateToSave = {
      currentStep: state.currentStep,
      user: state.user,
      documents: state.documents,
      trustScore: state.trustScore,
      isCompleted: state.isCompleted,
    };
    localStorage.setItem('kycState', JSON.stringify(stateToSave));
  }, [state]);

  // Action creators
  const actions = {
    setLoading: (isLoading) => 
      dispatch({ type: KYC_ACTIONS.SET_LOADING, payload: isLoading }),

    setCurrentStep: (step) => 
      dispatch({ type: KYC_ACTIONS.SET_CURRENT_STEP, payload: step }),

    updateUser: (userData) => 
      dispatch({ type: KYC_ACTIONS.UPDATE_USER, payload: userData }),

    addDocument: (type, data) => 
      dispatch({ type: KYC_ACTIONS.ADD_DOCUMENT, payload: { type, data } }),

    removeDocument: (type) => 
      dispatch({ type: KYC_ACTIONS.REMOVE_DOCUMENT, payload: type }),

    setFaceVerification: (data) => 
      dispatch({ type: KYC_ACTIONS.SET_FACE_VERIFICATION, payload: data }),

    updateTrustScore: (score) => 
      dispatch({ type: KYC_ACTIONS.UPDATE_TRUST_SCORE, payload: score }),

    addError: (error) => 
      dispatch({ type: KYC_ACTIONS.ADD_ERROR, payload: error }),

    clearErrors: () => 
      dispatch({ type: KYC_ACTIONS.CLEAR_ERRORS }),

    completeKYC: () => 
      dispatch({ type: KYC_ACTIONS.COMPLETE_KYC }),

    resetKYC: () => {
      localStorage.removeItem('kycState');
      dispatch({ type: KYC_ACTIONS.RESET_KYC });
    },

    addOfflineData: (data) => 
      dispatch({ type: KYC_ACTIONS.ADD_OFFLINE_DATA, payload: data }),

    syncOfflineData: () => 
      dispatch({ type: KYC_ACTIONS.SYNC_OFFLINE_DATA }),
  };

  // Calculate trust score based on completed steps
  useEffect(() => {
    let score = 0;
    
    // User information (20 points)
    if (state.user.name && state.user.email && state.user.phone) {
      score += 20;
    }
    
    // Documents (50 points - 25 each for primary docs)
    const primaryDocs = ['aadhaar', 'pan'];
    primaryDocs.forEach(docType => {
      if (state.documents[docType]) {
        score += 25;
      }
    });
    
    // Secondary documents (10 points total)
    const secondaryDocs = ['drivingLicense', 'voterId'];
    const secondaryCount = secondaryDocs.filter(docType => state.documents[docType]).length;
    score += Math.min(10, secondaryCount * 5);
    
    // Face verification (20 points)
    if (state.faceVerification.isCompleted) {
      score += 20;
    }
    
    // Update trust score if different
    if (score !== state.trustScore) {
      actions.updateTrustScore(score);
    }
  }, [state.user, state.documents, state.faceVerification]);

  const value = {
    state,
    actions,
    dispatch,
  };

  return (
    <KYCContext.Provider value={value}>
      {children}
    </KYCContext.Provider>
  );
};
