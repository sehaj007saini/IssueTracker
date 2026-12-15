# Officer and Admin Verification System - Complete Implementation

## Overview

The Issue Tracker system now includes a comprehensive **Officer and Admin Verification System** that ensures only genuine government officials can access the system while protecting citizen identities from unauthorized access.

## 🎯 Key Requirements Met

### 1. **Citizen Identity Protection** ✅
- Citizens' real identities are **completely hidden** from government officers
- Officers only see **anonymous IDs** (e.g., "CITIZEN-A3B4C5D6")
- Personal information (email, phone, real name) is **masked** or hidden
- Implemented via `AnonymizationService.java`

### 2. **Officer/Admin Verification** ✅
- Full details collected from officers and admins
- Multi-step verification process
- Document upload requirements
- Admin approval workflow
- Unverified officers **cannot access the system**

## 🏗️ System Architecture

### Components Created

#### 1. **Entity Layer**
- **`OfficerVerification.java`** - Main verification entity
  - Government ID verification
  - Department assignment
  - Document uploads (ID, appointment letter, authorization)
  - Multi-level verification status
  - Access level management (1-4)
  - Physical verification tracking

#### 2. **Repository Layer**
- **`OfficerVerificationRepository.java`**
  - Find by user, government ID, status
  - Query pending verifications
  - Count and filter verifications

#### 3. **Service Layer**
- **`OfficerVerificationService.java`**
  - Registration of new officers
  - Document upload handling
  - 9-point verification checklist
  - Approve/reject workflows
  - Access expiry management

- **`AnonymizationService.java`** (Already exists)
  - Anonymous ID generation
  - Email/phone masking
  - Role-based data filtering

#### 4. **Controller Layer**
- **`OfficerVerificationController.java`**
  - REST API endpoints for verification workflow
  - Admin review and approval endpoints
  - Status checking for officers

#### 5. **Security Layer**
- **`OfficerVerificationFilter.java`**
  - Intercepts all requests from OFFICER/ADMIN roles
  - Blocks unverified officers from accessing system
  - Checks verification status and access expiry
  - Returns detailed error messages

#### 6. **DTO Layer**
- **Request DTOs:**
  - `OfficerRegistrationRequest.java` - Officer registration
  - `OfficerDocumentUploadRequest.java` - Document upload
  - `OfficerVerificationDecisionRequest.java` - Admin decisions

- **Response DTOs:**
  - `OfficerVerificationResponse.java` - Full verification details
  - `VerificationStatusResponse.java` - Quick status check

#### 7. **Database Layer**
- **`V12__Create_Officer_Verification_Table.sql`** - Flyway migration
  - Creates `officer_verifications` table
  - Indexes for performance
  - Foreign key relationships
  - Check constraints for data integrity

## 🔐 Security Flow

### For Citizens (No Change)
```
Citizen → Register → Login → Access System ✅
(No verification needed)
```

### For Officers/Admins (New Flow)
```
Officer → Register with Gov Details → Account Created (INACTIVE)
       → Upload Documents → Status: DOCUMENTS_SUBMITTED
       → Admin Reviews → 9-Point Verification Check
       → Admin Approves → Account ACTIVATED
       → Officer Can Access System ✅

If verification fails at any step:
       → Access DENIED (Cannot use system)
```

## 📋 Verification Checklist (9 Points)

The system performs a comprehensive 9-point verification:

1. ✅ **Government ID Format** - Validates ID against pattern
2. ✅ **Department Assignment** - Must be assigned to valid department
3. ✅ **Designation Provided** - Job title/position required
4. ⏳ **Office Contact** - Office phone number
5. ✅ **Document Upload** - Minimum 2 documents required:
   - Government-issued ID
   - Appointment letter
   - Authorization letter (optional)
6. ⏳ **Email Verification** - Must verify official email (@gov.in)
7. ⏳ **Phone Verification** - Must verify official phone
8. ⏳ **Physical Verification** - In-person verification at office
9. ⏳ **Reporting Officer** - Supervisor information

**Approval Criteria:** No failed checks + minimum 5 passed checks + 2 documents uploaded

## 🔑 API Endpoints

### Public Endpoints (No Auth Required)

#### 1. Register Officer/Admin
```http
POST /api/verification/register
Content-Type: application/json

{
  "email": "officer@gov.in",
  "password": "SecurePass123!",
  "name": "John Doe",
  "phone": "+919876543210",
  "governmentId": "EMP/2024/12345",
  "governmentIdType": "EMPLOYEE_ID",
  "departmentId": 1,
  "designation": "Road Safety Inspector",
  "officeAddress": "Municipal Corporation, City Hall",
  "officePhone": "022-12345678",
  "reportingOfficer": "Jane Smith (Senior Inspector)"
}
```

**Response:** `201 Created` with verification details

**Validation:**
- Email must be `@gov.in` domain
- Password required
- Government ID must follow format
- Department must exist
- Duplicate government IDs rejected

---

### Authenticated Endpoints

#### 2. Check Own Verification Status
```http
GET /api/verification/status
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "isVerified": false,
  "status": "PENDING",
  "message": "Verification pending. Completion: 45%",
  "accessLevel": 1,
  "accessExpiryDate": null,
  "accessExpired": false,
  "completionPercentage": 45
}
```

#### 3. Upload Verification Document
```http
POST /api/verification/documents
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "verificationId": 123,
  "documentType": "ID_DOCUMENT",
  "documentUrl": "https://storage.example.com/docs/gov-id.pdf"
}
```

**Document Types:**
- `ID_DOCUMENT` - Government-issued ID
- `APPOINTMENT_LETTER` - Official appointment letter
- `AUTHORIZATION_LETTER` - Department authorization

---

### Admin-Only Endpoints

#### 4. Get All Pending Verifications
```http
GET /api/verification/pending
Authorization: Bearer <admin_jwt_token>
```

**Response:** Array of verification records with full details

#### 5. Get Verification by ID
```http
GET /api/verification/{verificationId}
Authorization: Bearer <admin_jwt_token>
```

**Response:** Full verification details including:
- User information
- Government ID details
- Department and designation
- Uploaded documents
- Verification progress (9-point checklist)
- Completion percentage

#### 6. Approve/Reject Verification
```http
POST /api/verification/decision
Authorization: Bearer <admin_jwt_token>
Content-Type: application/json

{
  "verificationId": 123,
  "decision": "APPROVE",
  "notes": "All documents verified. Physical verification completed.",
  "accessLevel": 2,
  "accessValidityDays": 365
}
```

**Decisions:**
- `APPROVE` - Activate officer account
- `REJECT` - Deny access with reason

**Access Levels:**
- `1` = Basic (View only)
- `2` = Standard (View + Update)
- `3` = High (View + Update + Assign)
- `4` = Admin (Full access)

#### 7. Verify Email
```http
POST /api/verification/{verificationId}/verify-email
Authorization: Bearer <admin_jwt_token>
```

#### 8. Verify Phone
```http
POST /api/verification/{verificationId}/verify-phone
Authorization: Bearer <admin_jwt_token>
```

#### 9. Record Physical Verification
```http
POST /api/verification/{verificationId}/physical-verification?location=City Hall Office
Authorization: Bearer <admin_jwt_token>
```

## 🛡️ Access Control

### Security Filter Flow

```
Request → JwtAuthenticationFilter (Validates JWT)
       → OfficerVerificationFilter (Checks if OFFICER/ADMIN)
       → If OFFICER/ADMIN: Check Verification Status
          - Not Found → 403 Forbidden
          - Pending → 403 Forbidden (wait for approval)
          - Rejected → 403 Forbidden (show reason)
          - Expired → 403 Forbidden (renew required)
          - Suspended → 403 Forbidden (show reason)
          - Approved + Active → ✅ Allow Access
       → If CITIZEN: ✅ Allow Access (No verification needed)
```

### Excluded Paths (No Verification Check)
- `/api/auth/**` - Authentication
- `/api/otp/**` - OTP login
- `/api/verification/register` - Registration
- `/api/verification/status` - Status check
- `/api/verification/documents` - Document upload
- `/swagger-ui/**` - API docs
- `/v3/api-docs/**` - OpenAPI
- `/actuator/**` - Health checks

## 📊 Verification Statuses

| Status | Description | Officer Can Access? |
|--------|-------------|-------------------|
| `PENDING` | Initial registration | ❌ No |
| `DOCUMENTS_SUBMITTED` | Documents uploaded | ❌ No |
| `UNDER_REVIEW` | Admin reviewing | ❌ No |
| `VERIFICATION_REQUESTED` | Additional info needed | ❌ No |
| `APPROVED` | Fully verified | ✅ Yes |
| `REJECTED` | Verification failed | ❌ No |
| `SUSPENDED` | Temporarily suspended | ❌ No |
| `REVOKED` | Permanently revoked | ❌ No |

## 🔒 Citizen Identity Protection

### What Officers See vs. What's Hidden

| Data Field | Citizen Sees | Officer Sees | Admin Sees |
|------------|--------------|--------------|------------|
| User ID | Real ID (123) | Anonymous ID (CITIZEN-A3B4C5D6) | Real ID + Anonymous ID |
| Name | Full Name | "Anonymous Citizen" | Full Name (Masked: J*** D***) |
| Email | Full Email | Hidden (***@***.***) | Masked (j***@example.com) |
| Phone | Full Phone | Hidden (***-***-****) | Masked (+91***43210) |
| Reputation | Yes | Yes | Yes |
| Reports Count | Yes | Yes | Yes |
| Account Age | Yes | Yes | Yes |

### Implementation

The `AnonymizationService` provides three methods:

1. **`anonymizeForOfficer(User user)`** - For OFFICER role
   - Shows only anonymous data
   - No real identity information

2. **`anonymizeForCitizen(User user)`** - For other CITIZENS
   - Shows slightly more than officers
   - Still protects identity

3. **`getFullData(User user)`** - For ADMIN role or user themselves
   - Shows complete data
   - Email/phone partially masked

**Usage Example:**
```java
// In IssueController or UserController
AnonymizedUserData citizenData = anonymizationService.anonymizeForOfficer(citizen);
// Officer sees: "CITIZEN-A3B4C5D6", "Anonymous Citizen", no email/phone
```

## 🎓 Government ID Formats Supported

| ID Type | Format | Example |
|---------|--------|---------|
| `EMPLOYEE_ID` | EMP/YYYY/NNNNN | EMP/2024/12345 |
| `BADGE_NUMBER` | BADGE-NNNNN | BADGE-54321 |
| `AADHAAR` | XXXX-XXXX-XXXX | 1234-5678-9012 |
| `PAN` | XXXXX9999X | ABCDE1234F |

## 📁 Database Schema

### Table: `officer_verifications`

```sql
CREATE TABLE officer_verifications (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    
    -- Government verification
    government_id VARCHAR(50) NOT NULL UNIQUE,
    government_id_type VARCHAR(50) NOT NULL,
    
    -- Department info
    department_id BIGINT,
    designation VARCHAR(100) NOT NULL,
    office_address TEXT,
    office_phone VARCHAR(20),
    reporting_officer VARCHAR(100),
    
    -- Documents
    id_document_url VARCHAR(500),
    appointment_letter_url VARCHAR(500),
    authorization_letter_url VARCHAR(500),
    
    -- Verification status
    verification_status VARCHAR(50) NOT NULL DEFAULT 'PENDING',
    verified_by_admin_id BIGINT,
    verification_notes TEXT,
    verified_at TIMESTAMP,
    
    -- Additional verification
    email_verified BOOLEAN DEFAULT FALSE,
    phone_verified BOOLEAN DEFAULT FALSE,
    physical_verification_done BOOLEAN DEFAULT FALSE,
    physical_verification_date TIMESTAMP,
    physical_verification_location VARCHAR(200),
    
    -- Security
    access_level INTEGER DEFAULT 1,
    access_expiry_date TIMESTAMP,
    is_active BOOLEAN DEFAULT FALSE,
    suspension_reason TEXT,
    suspended_at TIMESTAMP,
    
    -- Audit
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT fk_officer_verification_user FOREIGN KEY (user_id) REFERENCES users(id),
    CONSTRAINT fk_officer_verification_department FOREIGN KEY (department_id) REFERENCES departments(id),
    CONSTRAINT chk_access_level CHECK (access_level >= 1 AND access_level <= 4)
);
```

## 🧪 Testing the System

### Test Flow for Officer Registration

1. **Register as Officer:**
```bash
curl -X POST http://localhost:8080/api/verification/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "inspector@gov.in",
    "password": "Password123!",
    "name": "Rajesh Kumar",
    "phone": "+919876543210",
    "governmentId": "EMP/2024/00001",
    "governmentIdType": "EMPLOYEE_ID",
    "departmentId": 1,
    "designation": "Road Inspector",
    "officeAddress": "Municipal Office, City Center",
    "officePhone": "022-12345678",
    "reportingOfficer": "Senior Inspector Sharma"
  }'
```

2. **Login (Will fail - account inactive)**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "inspector@gov.in",
    "password": "Password123!"
  }'
```
**Expected:** Error - Account not active

3. **Admin Approves:**
```bash
curl -X POST http://localhost:8080/api/verification/decision \
  -H "Authorization: Bearer <admin_token>" \
  -H "Content-Type: application/json" \
  -d '{
    "verificationId": 1,
    "decision": "APPROVE",
    "notes": "Verified all documents",
    "accessLevel": 2,
    "accessValidityDays": 365
  }'
```

4. **Login Again (Will succeed)**
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "inspector@gov.in",
    "password": "Password123!"
  }'
```
**Expected:** Success - JWT token returned

5. **Access System (Will succeed)**
```bash
curl -X GET http://localhost:8080/api/issues \
  -H "Authorization: Bearer <officer_token>"
```
**Expected:** Success - Issues list returned (with anonymized citizen data)

## 🚀 Deployment Checklist

- [x] Entity created: `OfficerVerification.java`
- [x] Repository created: `OfficerVerificationRepository.java`
- [x] Service created: `OfficerVerificationService.java`
- [x] Service updated: `AnonymizationService.java` (already exists)
- [x] Controller created: `OfficerVerificationController.java`
- [x] Security filter created: `OfficerVerificationFilter.java`
- [x] SecurityConfig updated to integrate filter
- [x] Request DTOs created (3 files)
- [x] Response DTOs created (2 files)
- [x] Database migration created: `V12__Create_Officer_Verification_Table.sql`
- [x] Documentation created

## ⚠️ Important Notes

### 1. **Initial Admin Account**
You need at least one ADMIN account that is pre-verified to approve other officers. Options:
- **Option A:** Create admin via SQL directly in database
- **Option B:** Add a seed data migration with an admin account
- **Option C:** Add a flag to skip verification for first admin

### 2. **Email Validation**
Currently requires `@gov.in` email domain. Update in `OfficerRegistrationRequest.java` if different domain needed:
```java
@Pattern(regexp = "^[a-zA-Z0-9._%+-]+@gov\\.in$", 
         message = "Must be a government email (@gov.in)")
```

### 3. **Document Storage**
The system expects document URLs. You need to implement file upload separately using:
- AWS S3
- Cloud Storage (Google Cloud, Azure)
- Local file storage with proper security

### 4. **Physical Verification**
Currently manual process. Admin must:
- Schedule in-person meeting
- Verify physical documents
- Call the endpoint to record verification

## 🔄 Future Enhancements

1. **Email Verification Flow**
   - Send verification email with token
   - Auto-verify on click

2. **Phone OTP Verification**
   - Integrate with Twilio (already configured)
   - Send OTP to official phone

3. **Document OCR Verification**
   - Auto-extract data from documents
   - Validate against government databases

4. **Access Expiry Reminders**
   - Email/SMS notifications before expiry
   - Auto-renewal workflow

5. **Audit Logging**
   - Log all officer actions
   - Track data access for compliance

## 📞 Support

For questions or issues with the verification system:
- Check verification status via `/api/verification/status`
- Contact system administrator
- Review this documentation

## 📄 Related Documentation

- `PRIVACY_AND_ANONYMIZATION.md` - Citizen identity protection details
- `OFFICER_VERIFICATION_SYSTEM.md` - Original implementation notes
- `README.md` - Main project documentation

---

**System Status:** ✅ **FULLY IMPLEMENTED AND READY FOR TESTING**

**Last Updated:** December 5, 2026
