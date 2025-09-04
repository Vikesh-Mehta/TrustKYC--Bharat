# TrustKYC Bharat - API Documentation

## Base URL
```
Production: https://api.trustkyc.com
Staging: https://staging-api.trustkyc.com
Development: http://localhost:3000
```

## Authentication

All API requests require authentication using JWT tokens. Include the token in the Authorization header:

```http
Authorization: Bearer <your_jwt_token>
```

### Obtaining Access Token

**POST** `/auth/login`

```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64b1234567890abcdef123456",
    "email": "user@example.com",
    "phone": "+919876543210"
  }
}
```

## Rate Limiting

API requests are rate-limited to 100 requests per 15-minute window per IP address.

**Rate Limit Headers:**
- `X-RateLimit-Limit`: Request limit per window
- `X-RateLimit-Remaining`: Remaining requests in current window
- `X-RateLimit-Reset`: Time when the rate limit resets

## Error Handling

All errors return JSON with the following structure:

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE",
  "details": {}
}
```

**HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `409` - Conflict
- `429` - Too Many Requests
- `500` - Internal Server Error

## User Management API

### Register User

**POST** `/api/user/register`

Creates a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword123",
  "phone": "+919876543210",
  "fullName": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "64b1234567890abcdef123456",
    "email": "user@example.com",
    "phone": "+919876543210",
    "fullName": "John Doe",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### Get User Profile

**GET** `/api/user/profile`

Retrieves the current user's profile information.

**Response:**
```json
{
  "success": true,
  "user": {
    "id": "64b1234567890abcdef123456",
    "email": "user@example.com",
    "phone": "+919876543210",
    "profile": {
      "fullName": "John Doe",
      "dateOfBirth": "1990-05-15",
      "address": {
        "street": "123 Main Street",
        "city": "Mumbai",
        "state": "Maharashtra",
        "pincode": "400001"
      }
    },
    "preferences": {
      "language": "hi",
      "notifications": true,
      "theme": "light"
    },
    "kycStatus": "COMPLETED",
    "trustScore": 85
  }
}
```

### Update User Profile

**PUT** `/api/user/profile`

Updates user profile information.

**Request Body:**
```json
{
  "fullName": "John Smith",
  "dateOfBirth": "1990-05-15",
  "address": {
    "street": "456 New Street",
    "city": "Delhi",
    "state": "Delhi",
    "pincode": "110001"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "user": {
    "id": "64b1234567890abcdef123456",
    "profile": {
      "fullName": "John Smith",
      "dateOfBirth": "1990-05-15",
      "address": {
        "street": "456 New Street",
        "city": "Delhi",
        "state": "Delhi",
        "pincode": "110001"
      }
    }
  }
}
```

## KYC Workflow API

### Start KYC Process

**POST** `/api/kyc/start`

Initiates a new KYC verification process.

**Response:**
```json
{
  "success": true,
  "kycId": "64c1234567890abcdef123456",
  "status": "PENDING",
  "steps": {
    "personalInfo": { "completed": false },
    "documentUpload": { "completed": false },
    "faceVerification": { "completed": false }
  },
  "trustScore": 0
}
```

### Submit Personal Information

**POST** `/api/kyc/:kycId/personal-info`

Submits personal information for KYC verification.

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john.doe@example.com",
  "phone": "+919876543210",
  "dateOfBirth": "1990-05-15",
  "address": {
    "street": "123 Main Street",
    "city": "Mumbai",
    "state": "Maharashtra",
    "pincode": "400001"
  }
}
```

**Response:**
```json
{
  "success": true,
  "trustScore": 25,
  "nextStep": "document-upload",
  "message": "Personal information submitted successfully"
}
```

### Get KYC Status

**GET** `/api/kyc/:kycId/status`

Retrieves the current status of a KYC verification.

**Response:**
```json
{
  "success": true,
  "kycId": "64c1234567890abcdef123456",
  "status": "IN_PROGRESS",
  "trustScore": 65,
  "steps": {
    "personalInfo": { 
      "completed": true, 
      "completedAt": "2024-01-15T10:30:00.000Z" 
    },
    "documentUpload": { 
      "completed": true, 
      "completedAt": "2024-01-15T10:45:00.000Z" 
    },
    "faceVerification": { 
      "completed": false 
    }
  },
  "estimatedCompletion": "2024-01-15T11:00:00.000Z"
}
```

### Complete KYC Process

**POST** `/api/kyc/:kycId/complete`

Finalizes the KYC verification process.

**Response:**
```json
{
  "success": true,
  "status": "COMPLETED",
  "trustScore": 95,
  "certificate": {
    "id": "CERT_64c123456789",
    "issuedAt": "2024-01-15T11:00:00.000Z",
    "validUntil": "2025-01-15T11:00:00.000Z",
    "downloadUrl": "https://certificates.trustkyc.com/CERT_64c123456789.pdf"
  },
  "message": "KYC verification completed successfully"
}
```

## Document Management API

### Upload Document

**POST** `/api/documents/upload`

Uploads a document for verification.

**Request Body (multipart/form-data):**
```
file: [Document file]
type: "AADHAAR" | "PAN" | "PASSPORT" | "DRIVING_LICENSE" | "VOTER_ID"
kycId: "64c1234567890abcdef123456"
```

**Response:**
```json
{
  "success": true,
  "document": {
    "id": "64d1234567890abcdef123456",
    "type": "AADHAAR",
    "fileName": "aadhaar_front.jpg",
    "uploadedAt": "2024-01-15T10:45:00.000Z",
    "status": "PROCESSING",
    "ocrData": {
      "extracted": false,
      "processing": true
    }
  }
}
```

### Get Document Details

**GET** `/api/documents/:documentId`

Retrieves details of a specific document.

**Response:**
```json
{
  "success": true,
  "document": {
    "id": "64d1234567890abcdef123456",
    "type": "AADHAAR",
    "fileName": "aadhaar_front.jpg",
    "uploadedAt": "2024-01-15T10:45:00.000Z",
    "status": "VERIFIED",
    "ocrData": {
      "extracted": true,
      "data": {
        "name": "JOHN DOE",
        "number": "XXXX-XXXX-1234",
        "dateOfBirth": "15/05/1990",
        "address": "123 MAIN STREET, MUMBAI, MAHARASHTRA - 400001"
      },
      "confidence": 0.95
    },
    "verification": {
      "status": "VERIFIED",
      "verifiedAt": "2024-01-15T10:50:00.000Z",
      "checks": {
        "authenticity": true,
        "quality": true,
        "dataMatch": true
      }
    }
  }
}
```

### List User Documents

**GET** `/api/documents?kycId=:kycId`

Retrieves all documents for a specific KYC process.

**Response:**
```json
{
  "success": true,
  "documents": [
    {
      "id": "64d1234567890abcdef123456",
      "type": "AADHAAR",
      "fileName": "aadhaar_front.jpg",
      "status": "VERIFIED",
      "uploadedAt": "2024-01-15T10:45:00.000Z"
    },
    {
      "id": "64d1234567890abcdef123457",
      "type": "PAN",
      "fileName": "pan_card.jpg",
      "status": "PROCESSING",
      "uploadedAt": "2024-01-15T10:50:00.000Z"
    }
  ],
  "totalCount": 2
}
```

## Face Verification API

### Capture Face Image

**POST** `/api/face/capture`

Uploads a face image for verification.

**Request Body (multipart/form-data):**
```
image: [Face image file]
kycId: "64c1234567890abcdef123456"
```

**Response:**
```json
{
  "success": true,
  "faceId": "64e1234567890abcdef123456",
  "status": "PROCESSING",
  "quality": {
    "score": 0.92,
    "checks": {
      "brightness": true,
      "blur": true,
      "pose": true,
      "expression": true
    }
  }
}
```

### Perform Liveness Check

**POST** `/api/face/liveness`

Performs liveness detection on a face image.

**Request Body:**
```json
{
  "faceId": "64e1234567890abcdef123456",
  "challenges": [
    {
      "type": "BLINK",
      "completed": true,
      "timestamp": "2024-01-15T11:00:00.000Z"
    },
    {
      "type": "TURN_HEAD",
      "completed": true,
      "timestamp": "2024-01-15T11:00:05.000Z"
    }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "livenessScore": 0.89,
  "status": "VERIFIED",
  "checks": {
    "blinkDetected": true,
    "headMovement": true,
    "faceConsistency": true,
    "spoofingDetection": true
  },
  "confidence": 0.95
}
```

### Verify Face Match

**POST** `/api/face/verify`

Compares face image with document photo.

**Request Body:**
```json
{
  "faceId": "64e1234567890abcdef123456",
  "documentId": "64d1234567890abcdef123456"
}
```

**Response:**
```json
{
  "success": true,
  "matchScore": 0.94,
  "status": "MATCHED",
  "confidence": 0.96,
  "threshold": 0.85,
  "verification": {
    "faceSimilarity": 0.94,
    "documentQuality": 0.91,
    "biometricMatch": true
  }
}
```

## Analytics & Reporting API

### Get User Dashboard

**GET** `/api/user/dashboard`

Retrieves dashboard data for the authenticated user.

**Response:**
```json
{
  "success": true,
  "dashboard": {
    "user": {
      "name": "John Doe",
      "trustScore": 95,
      "kycStatus": "COMPLETED",
      "memberSince": "2024-01-15T10:30:00.000Z"
    },
    "statistics": {
      "totalVerifications": 1,
      "successfulVerifications": 1,
      "documentsUploaded": 3,
      "averageProcessingTime": "4 minutes"
    },
    "recentActivity": [
      {
        "type": "KYC_COMPLETED",
        "description": "KYC verification completed successfully",
        "timestamp": "2024-01-15T11:00:00.000Z"
      },
      {
        "type": "FACE_VERIFIED",
        "description": "Face verification successful",
        "timestamp": "2024-01-15T10:55:00.000Z"
      }
    ],
    "notifications": [
      {
        "id": "64f1234567890abcdef123456",
        "type": "SUCCESS",
        "title": "Verification Complete",
        "message": "Your KYC verification has been completed successfully",
        "read": false,
        "createdAt": "2024-01-15T11:00:00.000Z"
      }
    ]
  }
}
```

### Export User Data

**GET** `/api/user/export`

Exports user data in JSON format for GDPR compliance.

**Response:**
```json
{
  "success": true,
  "export": {
    "user": {
      "id": "64b1234567890abcdef123456",
      "email": "user@example.com",
      "phone": "+919876543210",
      "profile": { ... },
      "preferences": { ... }
    },
    "kycRecords": [ ... ],
    "documents": [ ... ],
    "activityLog": [ ... ],
    "generatedAt": "2024-01-15T12:00:00.000Z"
  }
}
```

## SDK Integration API

### Generate SDK Token

**POST** `/api/sdk/token`

Generates a temporary token for SDK integration.

**Request Body:**
```json
{
  "clientId": "your_client_id",
  "clientSecret": "your_client_secret",
  "scopes": ["kyc:write", "documents:read"],
  "expiresIn": 3600
}
```

**Response:**
```json
{
  "success": true,
  "token": "sdk_eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "expiresIn": 3600,
  "scopes": ["kyc:write", "documents:read"],
  "tokenType": "Bearer"
}
```

### SDK KYC Flow

**POST** `/api/sdk/kyc/verify`

Initiates KYC verification through SDK.

**Request Body:**
```json
{
  "userId": "external_user_123",
  "returnUrl": "https://yourapp.com/kyc-callback",
  "metadata": {
    "source": "mobile_app",
    "version": "1.0.0"
  }
}
```

**Response:**
```json
{
  "success": true,
  "verificationUrl": "https://kyc.trustkyc.com/verify/64c1234567890abcdef123456",
  "sessionId": "64c1234567890abcdef123456",
  "expiresAt": "2024-01-15T12:00:00.000Z"
}
```

## Webhook API

### Configure Webhooks

**POST** `/api/webhooks`

Configures webhook endpoints for receiving notifications.

**Request Body:**
```json
{
  "url": "https://yourapp.com/webhook/kyc",
  "events": ["kyc.completed", "kyc.failed", "document.verified"],
  "secret": "your_webhook_secret"
}
```

**Response:**
```json
{
  "success": true,
  "webhook": {
    "id": "64g1234567890abcdef123456",
    "url": "https://yourapp.com/webhook/kyc",
    "events": ["kyc.completed", "kyc.failed", "document.verified"],
    "status": "ACTIVE",
    "createdAt": "2024-01-15T12:00:00.000Z"
  }
}
```

### Webhook Payload Example

When a KYC verification is completed, you'll receive:

```json
{
  "event": "kyc.completed",
  "timestamp": "2024-01-15T11:00:00.000Z",
  "data": {
    "kycId": "64c1234567890abcdef123456",
    "userId": "64b1234567890abcdef123456",
    "status": "COMPLETED",
    "trustScore": 95,
    "completedAt": "2024-01-15T11:00:00.000Z",
    "certificate": {
      "id": "CERT_64c123456789",
      "downloadUrl": "https://certificates.trustkyc.com/CERT_64c123456789.pdf"
    }
  },
  "signature": "sha256=..."
}
```

## Testing

### Sandbox Environment

Use the sandbox environment for testing:

**Base URL:** `https://sandbox-api.trustkyc.com`

### Test Credentials

```json
{
  "testUser": {
    "email": "test@trustkyc.com",
    "password": "testpassword123"
  },
  "testDocuments": {
    "aadhaar": "test_aadhaar_12345",
    "pan": "ABCDE1234F"
  }
}
```

### Mock Responses

In sandbox mode, you can trigger specific responses:

- Use `test_success@trustkyc.com` for successful KYC
- Use `test_failure@trustkyc.com` for failed KYC
- Upload documents with `test_` prefix for instant verification

## Client Libraries

### JavaScript/Node.js

```bash
npm install @trustkyc/sdk
```

```javascript
const TrustKYC = require('@trustkyc/sdk');

const client = new TrustKYC({
  apiKey: 'your_api_key',
  environment: 'production' // or 'sandbox'
});

// Start KYC verification
const result = await client.kyc.start({
  userId: 'user123',
  returnUrl: 'https://yourapp.com/callback'
});
```

### Python

```bash
pip install trustkyc-python
```

```python
import trustkyc

client = trustkyc.Client(
    api_key='your_api_key',
    environment='production'
)

# Start KYC verification
result = client.kyc.start(
    user_id='user123',
    return_url='https://yourapp.com/callback'
)
```

### cURL Examples

```bash
# Start KYC process
curl -X POST https://api.trustkyc.com/api/kyc/start \
  -H "Authorization: Bearer your_jwt_token" \
  -H "Content-Type: application/json"

# Upload document
curl -X POST https://api.trustkyc.com/api/documents/upload \
  -H "Authorization: Bearer your_jwt_token" \
  -F "file=@document.jpg" \
  -F "type=AADHAAR" \
  -F "kycId=64c1234567890abcdef123456"
```

## Support

- **Documentation**: https://docs.trustkyc.com
- **Support Email**: support@trustkyc.com
- **Developer Portal**: https://developer.trustkyc.com
- **Status Page**: https://status.trustkyc.com

For technical support, include:
- API endpoint called
- Request/response payload
- Error message and timestamp
- Your client ID (never share your secret)
