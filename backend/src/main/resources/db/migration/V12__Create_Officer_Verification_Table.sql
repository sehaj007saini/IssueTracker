-- Create officer_verifications table for officer and admin verification
CREATE TABLE IF NOT EXISTS officer_verifications (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL UNIQUE,
    
    -- Government ID verification
    government_id VARCHAR(50) NOT NULL UNIQUE,
    government_id_type VARCHAR(50) NOT NULL,
    
    -- Department verification
    department_id BIGINT,
    designation VARCHAR(100) NOT NULL,
    office_address TEXT,
    office_phone VARCHAR(20),
    reporting_officer VARCHAR(100),
    
    -- Document verification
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
    
    -- Audit fields
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- Foreign keys
    CONSTRAINT fk_officer_verification_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_officer_verification_department FOREIGN KEY (department_id) REFERENCES departments(id) ON DELETE SET NULL,
    CONSTRAINT fk_officer_verification_admin FOREIGN KEY (verified_by_admin_id) REFERENCES users(id) ON DELETE SET NULL,
    
    -- Check constraints
    CONSTRAINT chk_access_level CHECK (access_level >= 1 AND access_level <= 4),
    CONSTRAINT chk_verification_status CHECK (verification_status IN (
        'PENDING', 'DOCUMENTS_SUBMITTED', 'UNDER_REVIEW', 'VERIFICATION_REQUESTED',
        'APPROVED', 'REJECTED', 'SUSPENDED', 'REVOKED'
    )),
    CONSTRAINT chk_government_id_type CHECK (government_id_type IN (
        'EMPLOYEE_ID', 'BADGE_NUMBER', 'AADHAAR', 'PAN'
    ))
);

-- Create indexes for faster queries
CREATE INDEX idx_officer_verification_user_id ON officer_verifications(user_id);
CREATE INDEX idx_officer_verification_status ON officer_verifications(verification_status);
CREATE INDEX idx_officer_verification_department_id ON officer_verifications(department_id);
CREATE INDEX idx_officer_verification_government_id ON officer_verifications(government_id);
CREATE INDEX idx_officer_verification_is_active ON officer_verifications(is_active);

-- Add comment to table
COMMENT ON TABLE officer_verifications IS 'Tracks verification status of government officers and admins to ensure only genuine officials can access the system';

-- Add comments to important columns
COMMENT ON COLUMN officer_verifications.government_id IS 'Unique government-issued ID (Employee ID, Badge Number, Aadhaar, PAN)';
COMMENT ON COLUMN officer_verifications.access_level IS 'Access level: 1=Basic, 2=Standard, 3=High, 4=Admin';
COMMENT ON COLUMN officer_verifications.verification_status IS 'Current verification status in the approval workflow';
COMMENT ON COLUMN officer_verifications.is_active IS 'Only true after verification is approved';
