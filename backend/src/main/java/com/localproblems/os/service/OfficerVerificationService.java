package com.localproblems.os.service;

import com.localproblems.os.entity.Department;
import com.localproblems.os.entity.OfficerVerification;
import com.localproblems.os.entity.User;
import com.localproblems.os.exception.ResourceNotFoundException;
import com.localproblems.os.exception.DuplicateResourceException;
import com.localproblems.os.repository.DepartmentRepository;
import com.localproblems.os.repository.OfficerVerificationRepository;
import com.localproblems.os.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

/**
 * Service to verify government officers and admins
 * Ensures only genuine officials can access the system
 */
@Service
public class OfficerVerificationService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private OfficerVerificationRepository verificationRepository;
    
    @Autowired
    private DepartmentRepository departmentRepository;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private AnonymizationService anonymizationService;
    
    /**
     * Comprehensive verification checklist for officers/admins
     */
    public VerificationChecklist performVerificationCheck(OfficerVerification verification) {
        List<String> passed = new ArrayList<>();
        List<String> failed = new ArrayList<>();
        List<String> pending = new ArrayList<>();
        
        // 1. Government ID Verification
        if (verification.getGovernmentId() != null && !verification.getGovernmentId().isEmpty()) {
            if (isValidGovernmentId(verification.getGovernmentId(), verification.getGovernmentIdType())) {
                passed.add("✅ Valid Government ID format");
            } else {
                failed.add("❌ Invalid Government ID format");
            }
        } else {
            pending.add("⏳ Government ID not provided");
        }
        
        // 2. Department Assignment
        if (verification.getDepartment() != null) {
            passed.add("✅ Assigned to Department: " + verification.getDepartment().getName());
        } else {
            failed.add("❌ No department assignment");
        }
        
        // 3. Designation Verification
        if (verification.getDesignation() != null && !verification.getDesignation().isEmpty()) {
            passed.add("✅ Designation: " + verification.getDesignation());
        } else {
            failed.add("❌ No designation specified");
        }
        
        // 4. Office Contact Verification
        if (verification.getOfficePhone() != null && !verification.getOfficePhone().isEmpty()) {
            passed.add("✅ Office contact provided");
        } else {
            pending.add("⏳ Office contact not provided");
        }
        
        // 5. Document Verification
        int documentsProvided = 0;
        if (verification.getIdDocumentUrl() != null) {
            documentsProvided++;
            passed.add("✅ ID document uploaded");
        }
        if (verification.getAppointmentLetterUrl() != null) {
            documentsProvided++;
            passed.add("✅ Appointment letter uploaded");
        }
        if (verification.getAuthorizationLetterUrl() != null) {
            documentsProvided++;
            passed.add("✅ Authorization letter uploaded");
        }
        
        if (documentsProvided < 2) {
            failed.add("❌ Insufficient documents (minimum 2 required)");
        }
        
        // 6. Email Verification
        if (verification.getEmailVerified() != null && verification.getEmailVerified()) {
            passed.add("✅ Official email verified");
        } else {
            pending.add("⏳ Email verification pending");
        }
        
        // 7. Phone Verification
        if (verification.getPhoneVerified() != null && verification.getPhoneVerified()) {
            passed.add("✅ Official phone verified");
        } else {
            pending.add("⏳ Phone verification pending");
        }
        
        // 8. Physical Verification
        if (verification.getPhysicalVerificationDone() != null && verification.getPhysicalVerificationDone()) {
            passed.add("✅ Physical verification completed at " + 
                      verification.getPhysicalVerificationLocation());
        } else {
            pending.add("⏳ Physical verification required");
        }
        
        // 9. Reporting Officer Verification
        if (verification.getReportingOfficer() != null && !verification.getReportingOfficer().isEmpty()) {
            passed.add("✅ Reporting officer: " + verification.getReportingOfficer());
        } else {
            pending.add("⏳ Reporting officer not specified");
        }
        
        // Calculate overall status
        boolean canApprove = failed.isEmpty() && 
                           passed.size() >= 5 && 
                           documentsProvided >= 2;
        
        return new VerificationChecklist(passed, failed, pending, canApprove);
    }
    
    /**
     * Validate government ID format
     */
    private boolean isValidGovernmentId(String governmentId, String idType) {
        if (governmentId == null || governmentId.isEmpty()) {
            return false;
        }
        
        switch (idType) {
            case "EMPLOYEE_ID":
                // Format: EMP/YYYY/NNNNN
                return governmentId.matches("^EMP/\\d{4}/\\d{5}$");
                
            case "BADGE_NUMBER":
                // Format: BADGE-NNNNN
                return governmentId.matches("^BADGE-\\d{5}$");
                
            case "AADHAAR":
                // Format: XXXX-XXXX-XXXX
                return governmentId.matches("^\\d{4}-\\d{4}-\\d{4}$");
                
            case "PAN":
                // Format: XXXXX9999X
                return governmentId.matches("^[A-Z]{5}\\d{4}[A-Z]$");
                
            default:
                return governmentId.length() >= 8;
        }
    }
    
    /**
     * Register new officer/admin for verification
     */
    @Transactional
    public OfficerVerification registerOfficer(String email, String password, String name, String phone,
                                               String governmentId, String governmentIdType, Long departmentId,
                                               String designation, String officeAddress, String officePhone,
                                               String reportingOfficer) {
        
        // Check if email already exists
        if (userRepository.findByEmail(email).isPresent()) {
            throw new DuplicateResourceException("Email already registered");
        }
        
        // Check if government ID already exists
        if (verificationRepository.existsByGovernmentId(governmentId)) {
            throw new DuplicateResourceException("Government ID already registered");
        }
        
        // Validate department
        Department department = departmentRepository.findById(departmentId)
                .orElseThrow(() -> new ResourceNotFoundException("Department not found"));
        
        // Create user account (inactive until verified)
        User user = new User();
        user.setEmail(email);
        user.setPasswordHash(passwordEncoder.encode(password));
        user.setName(name);
        user.setPhone(phone);
        user.setRole(User.UserRole.OFFICER); // Can be changed to ADMIN later
        user.setIsActive(false); // Inactive until verified
        
        // Generate anonymous ID for officer
        user.setAnonymousId(anonymizationService.generateAnonymousIdForUser(user));
        
        user = userRepository.save(user);
        
        // Create verification record
        OfficerVerification verification = new OfficerVerification();
        verification.setUser(user);
        verification.setGovernmentId(governmentId);
        verification.setGovernmentIdType(governmentIdType);
        verification.setDepartment(department);
        verification.setDesignation(designation);
        verification.setOfficeAddress(officeAddress);
        verification.setOfficePhone(officePhone);
        verification.setReportingOfficer(reportingOfficer);
        verification.setVerificationStatus(OfficerVerification.VerificationStatus.PENDING);
        verification.setIsActive(false);
        verification.setEmailVerified(false);
        verification.setPhoneVerified(false);
        verification.setPhysicalVerificationDone(false);
        verification.setAccessLevel(1);
        
        return verificationRepository.save(verification);
    }
    
    /**
     * Upload verification document
     */
    @Transactional
    public OfficerVerification uploadDocument(Long verificationId, String documentType, String documentUrl) {
        OfficerVerification verification = verificationRepository.findById(verificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Verification record not found"));
        
        switch (documentType) {
            case "ID_DOCUMENT":
                verification.setIdDocumentUrl(documentUrl);
                break;
            case "APPOINTMENT_LETTER":
                verification.setAppointmentLetterUrl(documentUrl);
                break;
            case "AUTHORIZATION_LETTER":
                verification.setAuthorizationLetterUrl(documentUrl);
                break;
            default:
                throw new IllegalArgumentException("Invalid document type");
        }
        
        // Update status if all required documents are uploaded
        if (verification.getIdDocumentUrl() != null && 
            verification.getAppointmentLetterUrl() != null) {
            verification.setVerificationStatus(OfficerVerification.VerificationStatus.DOCUMENTS_SUBMITTED);
        }
        
        return verificationRepository.save(verification);
    }
    
    /**
     * Get verification by user ID
     */
    public Optional<OfficerVerification> getVerificationByUserId(Long userId) {
        return verificationRepository.findByUserId(userId);
    }
    
    /**
     * Get all pending verifications (for admin review)
     */
    public List<OfficerVerification> getAllPendingVerifications() {
        return verificationRepository.findAllPendingVerifications();
    }
    
    /**
     * Get verification by ID
     */
    public OfficerVerification getVerificationById(Long verificationId) {
        return verificationRepository.findById(verificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Verification record not found"));
    }
    
    /**
     * Approve officer verification
     */
    @Transactional
    public OfficerVerification approveVerification(Long verificationId, Long adminId, String notes, 
                                                   Integer accessLevel, Integer accessValidityDays) {
        OfficerVerification verification = verificationRepository.findById(verificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Verification record not found"));
        
        // Perform verification check
        VerificationChecklist checklist = performVerificationCheck(verification);
        if (!checklist.canApprove()) {
            throw new IllegalStateException("Verification requirements not met. Failed checks: " + 
                                          String.join(", ", checklist.getFailed()));
        }
        
        // Update verification status
        verification.setVerificationStatus(OfficerVerification.VerificationStatus.APPROVED);
        verification.setIsActive(true);
        verification.setVerifiedAt(LocalDateTime.now());
        verification.setVerifiedByAdminId(adminId);
        verification.setVerificationNotes(notes);
        
        if (accessLevel != null && accessLevel >= 1 && accessLevel <= 4) {
            verification.setAccessLevel(accessLevel);
        }
        
        if (accessValidityDays != null && accessValidityDays > 0) {
            verification.setAccessExpiryDate(LocalDateTime.now().plusDays(accessValidityDays));
        }
        
        // Activate user account
        User user = verification.getUser();
        user.setIsActive(true);
        userRepository.save(user);
        
        return verificationRepository.save(verification);
    }
    
    /**
     * Reject officer verification
     */
    @Transactional
    public OfficerVerification rejectVerification(Long verificationId, Long adminId, String reason) {
        OfficerVerification verification = verificationRepository.findById(verificationId)
                .orElseThrow(() -> new ResourceNotFoundException("Verification record not found"));
        
        verification.setVerificationStatus(OfficerVerification.VerificationStatus.REJECTED);
        verification.setVerificationNotes(reason);
        verification.setIsActive(false);
        
        // Keep user account inactive
        User user = verification.getUser();
        user.setIsActive(false);
        userRepository.save(user);
        
        return verificationRepository.save(verification);
    }
    
    /**
     * Mark email as verified
     */
    @Transactional
    public void markEmailVerified(Long verificationId) {
        OfficerVerification verification = getVerificationById(verificationId);
        verification.setEmailVerified(true);
        verificationRepository.save(verification);
    }
    
    /**
     * Mark phone as verified
     */
    @Transactional
    public void markPhoneVerified(Long verificationId) {
        OfficerVerification verification = getVerificationById(verificationId);
        verification.setPhoneVerified(true);
        verificationRepository.save(verification);
    }
    
    /**
     * Record physical verification
     */
    @Transactional
    public void recordPhysicalVerification(Long verificationId, String location) {
        OfficerVerification verification = getVerificationById(verificationId);
        verification.setPhysicalVerificationDone(true);
        verification.setPhysicalVerificationDate(LocalDateTime.now());
        verification.setPhysicalVerificationLocation(location);
        verificationRepository.save(verification);
    }
    
    /**
     * Check if officer's access has expired
     */
    public boolean isAccessExpired(OfficerVerification verification) {
        if (verification.getAccessExpiryDate() == null) {
            return false;
        }
        return LocalDateTime.now().isAfter(verification.getAccessExpiryDate());
    }
    
    /**
     * Check if officer is active and verified
     */
    public boolean isOfficerActive(OfficerVerification verification) {
        return verification.getIsActive() &&
               verification.getVerificationStatus() == OfficerVerification.VerificationStatus.APPROVED &&
               !isAccessExpired(verification);
    }
    
    // DTO Classes
    
    public static class VerificationChecklist {
        private final List<String> passed;
        private final List<String> failed;
        private final List<String> pending;
        private final boolean canApprove;
        
        public VerificationChecklist(List<String> passed, List<String> failed, 
                                    List<String> pending, boolean canApprove) {
            this.passed = passed;
            this.failed = failed;
            this.pending = pending;
            this.canApprove = canApprove;
        }
        
        public List<String> getPassed() {
            return passed;
        }
        
        public List<String> getFailed() {
            return failed;
        }
        
        public List<String> getPending() {
            return pending;
        }
        
        public boolean canApprove() {
            return canApprove;
        }
        
        public int getCompletionPercentage() {
            int total = passed.size() + failed.size() + pending.size();
            if (total == 0) return 0;
            return (passed.size() * 100) / total;
        }
    }
}
