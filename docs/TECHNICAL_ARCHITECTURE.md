# TrustKYC Bharat - Technical Architecture

## System Overview

TrustKYC Bharat is designed as a modern, scalable, and secure KYC platform built for the unique challenges of the Indian market. The architecture emphasizes offline capability, mobile-first design, and security while maintaining simplicity for end users.

## Architecture Principles

### 1. Mobile-First Design
- Progressive Web App (PWA) architecture
- Offline-capable functionality
- Touch-optimized interfaces
- Low-bandwidth optimization

### 2. Security by Design
- End-to-end encryption
- Zero-trust architecture
- Minimal data collection
- Privacy-preserving design

### 3. Scalability & Performance
- Microservices architecture
- Horizontal scaling capability
- CDN integration
- Efficient caching strategies

### 4. Accessibility & Inclusion
- Multi-language support
- Voice navigation
- Low-end device compatibility
- Intermittent connectivity handling

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                         │
├─────────────────────────────────────────────────────────────┤
│  React PWA Frontend     │  Mobile SDKs    │  Web Widgets   │
│  ├─ Service Worker      │  ├─ Android     │  ├─ Embed      │
│  ├─ Offline Storage     │  ├─ iOS         │  ├─ Redirect   │
│  ├─ Camera APIs         │  └─ React Native│  └─ iFrame     │
│  └─ Voice Recognition   │                 │                │
└─────────────────────────────────────────────────────────────┘
                                │
                        ┌───────▼───────┐
                        │  API Gateway  │
                        │  (Rate Limit, │
                        │   Auth, CORS) │
                        └───────┬───────┘
                                │
┌─────────────────────────────────────────────────────────────┐
│                     MICROSERVICES LAYER                     │
├─────────────────────────────────────────────────────────────┤
│  User Service   │  KYC Service   │  Document   │  Face      │
│  ├─ Auth        │  ├─ Workflow   │  Service    │  Service   │
│  ├─ Profile     │  ├─ Validation │  ├─ Upload  │  ├─ Capture│
│  ├─ Session     │  ├─ Trust Score│  ├─ OCR     │  ├─ Match  │
│  └─ Preferences │  └─ Compliance │  └─ Store   │  └─ Verify │
├─────────────────────────────────────────────────────────────┤
│  Notification   │  Analytics     │  AI/ML      │  Security  │
│  Service        │  Service       │  Service    │  Service   │
│  ├─ SMS/Email   │  ├─ Metrics    │  ├─ LLM     │  ├─ Fraud  │
│  ├─ Push        │  ├─ Reports    │  ├─ Voice   │  ├─ Audit  │
│  └─ Voice       │  └─ Dashboard  │  └─ Vision  │  └─ Monitor│
└─────────────────────────────────────────────────────────────┘
                                │
┌─────────────────────────────────────────────────────────────┐
│                      DATA LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  Primary DB     │  Cache Layer   │  File Storage│  Search   │
│  (MongoDB)      │  (Redis)       │  (AWS S3)    │  (Elastic)│
│  ├─ User Data   │  ├─ Sessions   │  ├─ Documents│  ├─ Logs  │
│  ├─ KYC Records │  ├─ Temp Data  │  ├─ Images   │  ├─ Audit │
│  └─ Analytics   │  └─ Rate Limits│  └─ Backups  │  └─ Metrics│
└─────────────────────────────────────────────────────────────┘
                                │
┌─────────────────────────────────────────────────────────────┐
│                  EXTERNAL INTEGRATIONS                      │
├─────────────────────────────────────────────────────────────┤
│  Government APIs│  Payment APIs  │  Communication│  Cloud    │
│  ├─ UIDAI       │  ├─ Razorpay   │  ├─ Twilio    │  ├─ AWS   │
│  ├─ DigiLocker  │  ├─ Stripe     │  ├─ Firebase  │  ├─ GCP   │
│  └─ e-Sign      │  └─ Paytm      │  └─ SendGrid  │  └─ Azure │
└─────────────────────────────────────────────────────────────┘
```

## Frontend Architecture

### React PWA Structure

```
src/
├── components/           # Reusable UI components
│   ├── common/
│   │   ├── Header.js
│   │   ├── Footer.js
│   │   ├── LoadingScreen.js
│   │   └── OfflineIndicator.js
│   ├── forms/
│   │   ├── KYCForm.js
│   │   ├── DocumentUpload.js
│   │   └── FormValidation.js
│   └── ui/
│       ├── Button.js
│       ├── Input.js
│       └── Modal.js
├── pages/               # Main application pages
│   ├── Home.js
│   ├── KYCFlow.js
│   ├── DocumentUpload.js
│   ├── FaceVerification.js
│   ├── Success.js
│   └── Dashboard.js
├── context/             # State management
│   ├── KYCContext.js
│   ├── AuthContext.js
│   └── LanguageContext.js
├── hooks/               # Custom React hooks
│   ├── useNetworkStatus.js
│   ├── useCamera.js
│   ├── useVoiceRecognition.js
│   └── useLocalStorage.js
├── services/            # API and external services
│   ├── api.js
│   ├── storage.js
│   ├── camera.js
│   └── voice.js
├── utils/               # Utility functions
│   ├── validation.js
│   ├── encryption.js
│   ├── compression.js
│   └── i18n.js
└── assets/              # Static assets
    ├── images/
    ├── icons/
    └── locales/
```

### Progressive Web App Features

#### Service Worker Implementation
```javascript
// sw.js - Service Worker for offline capability
const CACHE_NAME = 'trustkyc-v1.0.0';
const urlsToCache = [
  '/',
  '/static/js/bundle.js',
  '/static/css/main.css',
  '/manifest.json'
];

// Cache essential resources
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(urlsToCache))
  );
});

// Serve cached content when offline
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Return cached version or fetch from network
        return response || fetch(event.request);
      }
    )
  );
});
```

#### Offline Data Management
```javascript
// services/storage.js
class OfflineStorage {
  constructor() {
    this.dbName = 'TrustKYC';
    this.version = 1;
    this.db = null;
  }

  async init() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version);
      
      request.onsuccess = () => {
        this.db = request.result;
        resolve();
      };
      
      request.onupgradeneeded = (event) => {
        const db = event.target.result;
        
        // Create object stores
        if (!db.objectStoreNames.contains('userData')) {
          db.createObjectStore('userData', { keyPath: 'id' });
        }
        
        if (!db.objectStoreNames.contains('documents')) {
          db.createObjectStore('documents', { keyPath: 'id' });
        }
      };
    });
  }

  async storeUserData(data) {
    const transaction = this.db.transaction(['userData'], 'readwrite');
    const store = transaction.objectStore('userData');
    return store.put(data);
  }

  async storeDocument(document) {
    // Compress image before storing
    const compressedDoc = await this.compressImage(document);
    const transaction = this.db.transaction(['documents'], 'readwrite');
    const store = transaction.objectStore('documents');
    return store.put(compressedDoc);
  }

  async syncWhenOnline() {
    if (!navigator.onLine) return;
    
    // Upload pending data to server
    const userData = await this.getUserData();
    const documents = await this.getDocuments();
    
    try {
      await this.uploadToServer({ userData, documents });
      await this.clearLocalData();
    } catch (error) {
      console.error('Sync failed:', error);
    }
  }
}
```

## Backend Architecture

### Microservices Design

#### API Gateway
```javascript
// gateway/index.js
const express = require('express');
const httpProxy = require('http-proxy-middleware');
const rateLimit = require('express-rate-limit');

const app = express();

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});

app.use(limiter);

// Service routing
const services = {
  user: 'http://user-service:3001',
  kyc: 'http://kyc-service:3002',
  document: 'http://document-service:3003',
  face: 'http://face-service:3004'
};

// Proxy setup
Object.keys(services).forEach(path => {
  app.use(`/api/${path}`, httpProxy({
    target: services[path],
    changeOrigin: true,
    pathRewrite: {
      [`^/api/${path}`]: ''
    }
  }));
});

app.listen(3000);
```

#### User Service
```javascript
// services/user/index.js
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('./models/User');

const app = express();

// User registration
app.post('/register', async (req, res) => {
  try {
    const { email, password, phone } = req.body;
    
    // Validate input
    if (!email || !password || !phone) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    
    // Check if user exists
    const existingUser = await User.findOne({ 
      $or: [{ email }, { phone }] 
    });
    
    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);
    
    // Create user
    const user = new User({
      email,
      password: hashedPassword,
      phone,
      createdAt: new Date()
    });
    
    await user.save();
    
    // Generate JWT
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        phone: user.phone
      }
    });
    
  } catch (error) {
    res.status(500).json({ error: 'Registration failed' });
  }
});

// User authentication
app.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    
    // Generate JWT
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );
    
    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        phone: user.phone
      }
    });
    
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

app.listen(3001);
```

#### KYC Service
```javascript
// services/kyc/index.js
const express = require('express');
const KYCRecord = require('./models/KYCRecord');
const { verifyToken } = require('./middleware/auth');
const { calculateTrustScore } = require('./utils/trustScore');

const app = express();

// Start KYC process
app.post('/start', verifyToken, async (req, res) => {
  try {
    const { userId } = req.user;
    
    // Check if KYC already in progress
    const existingKYC = await KYCRecord.findOne({ 
      userId, 
      status: { $in: ['PENDING', 'IN_PROGRESS'] }
    });
    
    if (existingKYC) {
      return res.json({
        success: true,
        kycId: existingKYC._id,
        status: existingKYC.status
      });
    }
    
    // Create new KYC record
    const kycRecord = new KYCRecord({
      userId,
      status: 'PENDING',
      createdAt: new Date(),
      steps: {
        personalInfo: { completed: false },
        documentUpload: { completed: false },
        faceVerification: { completed: false }
      }
    });
    
    await kycRecord.save();
    
    res.json({
      success: true,
      kycId: kycRecord._id,
      status: 'PENDING'
    });
    
  } catch (error) {
    res.status(500).json({ error: 'Failed to start KYC' });
  }
});

// Update personal information
app.post('/:kycId/personal-info', verifyToken, async (req, res) => {
  try {
    const { kycId } = req.params;
    const { fullName, email, phone, address } = req.body;
    
    const kycRecord = await KYCRecord.findById(kycId);
    if (!kycRecord) {
      return res.status(404).json({ error: 'KYC record not found' });
    }
    
    // Update personal information
    kycRecord.personalInfo = {
      fullName,
      email,
      phone,
      address,
      completedAt: new Date()
    };
    
    kycRecord.steps.personalInfo.completed = true;
    kycRecord.status = 'IN_PROGRESS';
    
    // Calculate trust score
    kycRecord.trustScore = calculateTrustScore(kycRecord);
    
    await kycRecord.save();
    
    res.json({
      success: true,
      trustScore: kycRecord.trustScore,
      nextStep: 'document-upload'
    });
    
  } catch (error) {
    res.status(500).json({ error: 'Failed to update personal info' });
  }
});

app.listen(3002);
```

## Database Design

### MongoDB Schema Design

#### User Collection
```javascript
{
  _id: ObjectId,
  email: String,
  phone: String,
  password: String, // Hashed
  profile: {
    fullName: String,
    dateOfBirth: Date,
    address: {
      street: String,
      city: String,
      state: String,
      pincode: String
    }
  },
  preferences: {
    language: String,
    notifications: Boolean,
    theme: String
  },
  security: {
    twoFactorEnabled: Boolean,
    lastLogin: Date,
    loginAttempts: Number
  },
  createdAt: Date,
  updatedAt: Date
}
```

#### KYC Records Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId, // Reference to User
  status: String, // PENDING, IN_PROGRESS, COMPLETED, REJECTED
  trustScore: Number, // 0-100
  personalInfo: {
    fullName: String,
    email: String,
    phone: String,
    address: Object,
    completedAt: Date
  },
  documents: [{
    type: String, // AADHAAR, PAN, PASSPORT, etc.
    number: String,
    fileName: String,
    s3Key: String,
    ocrData: Object,
    verified: Boolean,
    uploadedAt: Date
  }],
  faceVerification: {
    faceImageKey: String,
    livenessScore: Number,
    matchScore: Number,
    verified: Boolean,
    completedAt: Date
  },
  steps: {
    personalInfo: { completed: Boolean, completedAt: Date },
    documentUpload: { completed: Boolean, completedAt: Date },
    faceVerification: { completed: Boolean, completedAt: Date }
  },
  auditLog: [{
    action: String,
    timestamp: Date,
    ipAddress: String,
    userAgent: String
  }],
  createdAt: Date,
  completedAt: Date
}
```

### Redis Caching Strategy

```javascript
// Cache configuration
const cacheConfig = {
  userSessions: {
    ttl: 24 * 60 * 60, // 24 hours
    prefix: 'session:'
  },
  kycData: {
    ttl: 60 * 60, // 1 hour
    prefix: 'kyc:'
  },
  rateLimits: {
    ttl: 15 * 60, // 15 minutes
    prefix: 'ratelimit:'
  },
  ocrResults: {
    ttl: 7 * 24 * 60 * 60, // 7 days
    prefix: 'ocr:'
  }
};

// Cache implementation
class CacheService {
  constructor(redisClient) {
    this.redis = redisClient;
  }

  async setUserSession(userId, sessionData) {
    const key = `${cacheConfig.userSessions.prefix}${userId}`;
    await this.redis.setex(
      key, 
      cacheConfig.userSessions.ttl, 
      JSON.stringify(sessionData)
    );
  }

  async getUserSession(userId) {
    const key = `${cacheConfig.userSessions.prefix}${userId}`;
    const data = await this.redis.get(key);
    return data ? JSON.parse(data) : null;
  }

  async cacheKYCData(kycId, data) {
    const key = `${cacheConfig.kycData.prefix}${kycId}`;
    await this.redis.setex(
      key,
      cacheConfig.kycData.ttl,
      JSON.stringify(data)
    );
  }
}
```

## Security Architecture

### Authentication & Authorization

#### JWT Implementation
```javascript
// middleware/auth.js
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const verifyToken = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({ error: 'Access denied. No token provided.' });
    }
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ error: 'Invalid token.' });
    }
    
    req.user = {
      userId: user._id,
      email: user.email
    };
    
    next();
  } catch (error) {
    res.status(401).json({ error: 'Invalid token.' });
  }
};

module.exports = { verifyToken };
```

#### Role-Based Access Control (RBAC)
```javascript
// middleware/rbac.js
const authorize = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Access denied' });
    }
    
    const userRole = req.user.role;
    
    if (!roles.includes(userRole)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    
    next();
  };
};

// Usage
app.get('/admin/users', verifyToken, authorize(['ADMIN']), getUsersList);
app.get('/kyc/:id', verifyToken, authorize(['USER', 'ADMIN']), getKYCRecord);
```

### Data Encryption

#### Encryption Service
```javascript
// services/encryption.js
const crypto = require('crypto');

class EncryptionService {
  constructor() {
    this.algorithm = 'aes-256-gcm';
    this.secretKey = process.env.ENCRYPTION_KEY;
  }

  encrypt(text) {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipher(this.algorithm, this.secretKey);
    
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const authTag = cipher.getAuthTag();
    
    return {
      encrypted,
      iv: iv.toString('hex'),
      authTag: authTag.toString('hex')
    };
  }

  decrypt(encryptedData) {
    const { encrypted, iv, authTag } = encryptedData;
    
    const decipher = crypto.createDecipher(this.algorithm, this.secretKey);
    decipher.setAuthTag(Buffer.from(authTag, 'hex'));
    
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  }

  hashPassword(password) {
    return bcrypt.hash(password, 12);
  }

  verifyPassword(password, hash) {
    return bcrypt.compare(password, hash);
  }
}
```

### Security Middleware Stack

```javascript
// middleware/security.js
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const securityMiddleware = (app) => {
  // Helmet for security headers
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'"],
        scriptSrc: ["'self'"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'", "https://api.trustkyc.com"]
      }
    },
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true
    }
  }));

  // CORS configuration
  app.use(cors({
    origin: process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:3000'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  }));

  // Rate limiting
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests, please try again later.'
  });

  app.use('/api/', limiter);

  // Request size limiting
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));
};
```

## Performance Optimization

### Caching Strategy

#### Multi-Level Caching
```javascript
// services/cache.js
class CacheStrategy {
  constructor() {
    this.l1Cache = new Map(); // In-memory cache
    this.l2Cache = redisClient; // Redis cache
    this.l3Cache = database; // Database
  }

  async get(key) {
    // Level 1: In-memory cache
    if (this.l1Cache.has(key)) {
      return this.l1Cache.get(key);
    }

    // Level 2: Redis cache
    const redisData = await this.l2Cache.get(key);
    if (redisData) {
      const data = JSON.parse(redisData);
      this.l1Cache.set(key, data);
      return data;
    }

    // Level 3: Database
    const dbData = await this.l3Cache.findOne({ _id: key });
    if (dbData) {
      await this.l2Cache.setex(key, 3600, JSON.stringify(dbData));
      this.l1Cache.set(key, dbData);
      return dbData;
    }

    return null;
  }

  async set(key, data, ttl = 3600) {
    // Update all cache levels
    this.l1Cache.set(key, data);
    await this.l2Cache.setex(key, ttl, JSON.stringify(data));
    await this.l3Cache.save(data);
  }
}
```

### Database Optimization

#### Indexing Strategy
```javascript
// Database indexes for optimal performance
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ phone: 1 }, { unique: true });
db.users.createIndex({ "profile.fullName": "text" });

db.kycRecords.createIndex({ userId: 1 });
db.kycRecords.createIndex({ status: 1 });
db.kycRecords.createIndex({ createdAt: -1 });
db.kycRecords.createIndex({ "documents.type": 1 });
db.kycRecords.createIndex({ trustScore: -1 });

// Compound indexes for complex queries
db.kycRecords.createIndex({ userId: 1, status: 1 });
db.kycRecords.createIndex({ status: 1, createdAt: -1 });
```

## Deployment Architecture

### Container Orchestration
```yaml
# docker-compose.yml
version: '3.8'

services:
  # API Gateway
  gateway:
    build: ./gateway
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    depends_on:
      - user-service
      - kyc-service

  # User Service
  user-service:
    build: ./services/user
    environment:
      - MONGODB_URI=mongodb://mongo:27017/trustkyc
      - JWT_SECRET=${JWT_SECRET}
    depends_on:
      - mongo
      - redis

  # KYC Service
  kyc-service:
    build: ./services/kyc
    environment:
      - MONGODB_URI=mongodb://mongo:27017/trustkyc
    depends_on:
      - mongo
      - redis

  # Database
  mongo:
    image: mongo:4.4
    volumes:
      - mongo_data:/data/db
    environment:
      - MONGO_INITDB_ROOT_USERNAME=${MONGO_USERNAME}
      - MONGO_INITDB_ROOT_PASSWORD=${MONGO_PASSWORD}

  # Cache
  redis:
    image: redis:6-alpine
    volumes:
      - redis_data:/data

  # Load Balancer
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./ssl:/etc/nginx/ssl
    depends_on:
      - gateway

volumes:
  mongo_data:
  redis_data:
```

### Kubernetes Deployment
```yaml
# kubernetes/deployment.yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: trustkyc-api
spec:
  replicas: 3
  selector:
    matchLabels:
      app: trustkyc-api
  template:
    metadata:
      labels:
        app: trustkyc-api
    spec:
      containers:
      - name: api
        image: trustkyc/api:latest
        ports:
        - containerPort: 3000
        env:
        - name: MONGODB_URI
          valueFrom:
            secretKeyRef:
              name: db-secret
              key: uri
        - name: JWT_SECRET
          valueFrom:
            secretKeyRef:
              name: auth-secret
              key: jwt-secret
        resources:
          requests:
            memory: "256Mi"
            cpu: "250m"
          limits:
            memory: "512Mi"
            cpu: "500m"
        livenessProbe:
          httpGet:
            path: /health
            port: 3000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /ready
            port: 3000
          initialDelaySeconds: 5
          periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: trustkyc-api-service
spec:
  selector:
    app: trustkyc-api
  ports:
  - port: 80
    targetPort: 3000
  type: LoadBalancer
```

## Monitoring & Observability

### Application Monitoring
```javascript
// monitoring/metrics.js
const prometheus = require('prom-client');

// Create metrics
const httpRequestDuration = new prometheus.Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code']
});

const kycCompletionRate = new prometheus.Counter({
  name: 'kyc_completion_total',
  help: 'Total number of KYC completions',
  labelNames: ['status']
});

const trustScoreDistribution = new prometheus.Histogram({
  name: 'trust_score_distribution',
  help: 'Distribution of trust scores',
  buckets: [0, 20, 40, 60, 80, 100]
});

// Middleware to collect metrics
const metricsMiddleware = (req, res, next) => {
  const start = Date.now();
  
  res.on('finish', () => {
    const duration = (Date.now() - start) / 1000;
    httpRequestDuration
      .labels(req.method, req.route?.path || req.path, res.statusCode)
      .observe(duration);
  });
  
  next();
};

module.exports = {
  httpRequestDuration,
  kycCompletionRate,
  trustScoreDistribution,
  metricsMiddleware
};
```

### Logging Strategy
```javascript
// logging/logger.js
const winston = require('winston');

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  defaultMeta: { service: 'trustkyc-api' },
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

if (process.env.NODE_ENV !== 'production') {
  logger.add(new winston.transports.Console({
    format: winston.format.simple()
  }));
}

// Audit logging for sensitive operations
const auditLogger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({ filename: 'audit.log' })
  ]
});

module.exports = { logger, auditLogger };
```

## Disaster Recovery

### Backup Strategy
```javascript
// scripts/backup.js
const { MongoClient } = require('mongodb');
const AWS = require('aws-sdk');

class BackupService {
  constructor() {
    this.s3 = new AWS.S3();
    this.bucketName = 'trustkyc-backups';
  }

  async createDatabaseBackup() {
    const timestamp = new Date().toISOString();
    const filename = `backup-${timestamp}.gz`;
    
    // Create MongoDB dump
    const { exec } = require('child_process');
    
    return new Promise((resolve, reject) => {
      exec(`mongodump --uri="${process.env.MONGODB_URI}" --archive --gzip`, 
        (error, stdout, stderr) => {
          if (error) {
            reject(error);
            return;
          }
          
          // Upload to S3
          this.uploadToS3(stdout, filename)
            .then(resolve)
            .catch(reject);
        }
      );
    });
  }

  async uploadToS3(data, filename) {
    const params = {
      Bucket: this.bucketName,
      Key: filename,
      Body: data,
      ServerSideEncryption: 'AES256'
    };

    return this.s3.upload(params).promise();
  }

  async restoreDatabase(backupFilename) {
    // Download from S3
    const params = {
      Bucket: this.bucketName,
      Key: backupFilename
    };

    const backup = await this.s3.getObject(params).promise();
    
    // Restore MongoDB
    const { exec } = require('child_process');
    
    return new Promise((resolve, reject) => {
      exec(`mongorestore --uri="${process.env.MONGODB_URI}" --archive --gzip`,
        { input: backup.Body },
        (error, stdout, stderr) => {
          if (error) {
            reject(error);
            return;
          }
          resolve(stdout);
        }
      );
    });
  }
}
```

This comprehensive technical architecture document provides the blueprint for building and scaling TrustKYC Bharat. The architecture is designed to handle the unique challenges of the Indian market while maintaining security, performance, and accessibility standards.
