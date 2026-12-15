package com.localproblems.os.entity;

import jakarta.persistence.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

/**
 * Entity to track officer and admin verification
 * Ensures only genuine government officials can access the system
 */
@Entity
@Table(name = "officer_verifications")
@EntityListeners(AuditingEntityListener.class)
public class OfficerVerification {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false, unique = true)
    private User user;
    
    // Government ID verification
    @Column(name = "government_id", nullable = false, unique = true, length = 50)
    private String governmentId; // Employee ID, Badge Number, etc.
    
    @Column(name = "government_id_type", nullable = false, length = 50)
    private String governmentIdType; // "EMPLOYEE_ID", "BADGE_NUMBER", "AADHAAR"
    
    // Department verification
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "department_id")
    private Department department;
    
    @Column(name = "designation", nullable = false, length = 100)
    private String designation; // "Road Inspector", "Ward Officer", etc.
    
    @Column(name = "office_address", columnDefinition = "TEXT")
    private String officeAddress;
    
    @Column(name = "office_phone", length = 20)
    private String officePhone;
    
    @Column(name = "reporting_officer", length = 100)
    private String reportingOfficer; // Supervisor name
    
    // Document verification
    @Column(name = "id_document_url", length = 500)
    private String idDocumentUrl; // Uploaded government ID
    
    @Column(name = "appointment_letter_url", length = 500)
    private String appointmentLetterUrl; // Appointment letter
    
    @Column(name = "authorization_letter_url", length = 500)
    private String authorizationLetterUrl; // Department authorization
    
    // Verification status
    @Enumerated(EnumType.STRING)
    @Column(name = "verification_status", nullable = false)
    private VerificationStatus verificationStatus = VerificationStatus.PENDING;
    
    @Column(name = "verified_by_admin_id")
    private Long verifiedByAdminId;
    
    @Column(name = "verification_notes", columnDefinition = "TEXT")
    private String verificationNotes;
    
    @Column(name = "verified_at")
    private LocalDateTime verifiedAt;
    
    // Additional verification
    @Column(name = "email_verified")
    private Boolean emailVerified = false;
    
    @Column(name = "phone_verified")
    private Boolean phoneVerified = false;
    
    @Column(name = "physical_verification_done")
    private Boolean physicalVerificationDone = false;
    
    @Column(name = "physical_verification_date")
    private LocalDateTime physicalVerificationDate;
    
    @Column(name = "physical_verification_location", length = 200)
    private String physicalVerificationLocation;
    
    // Security
    @Column(name = "access_level")
    private Integer accessLevel = 1; // 1=Basic, 2=Standard, 3=High, 4=Admin
    
    @Column(name = "access_expiry_date")
    private LocalDateTime accessExpiryDate;
    
    @Column(name = "is_active")
    private Boolean isActive = false; // Only true after verification
    
    @Column(name = "suspension_reason", columnDefinition = "TEXT")
    private String suspensionReason;
    
    @Column(name = "suspended_at")
    private LocalDateTime suspendedAt;
    
    // Audit fields
    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    public enum VerificationStatus {
        PENDING,           // Initial state
        DOCUMENTS_SUBMITTED, // Documents uploaded
        UNDER_REVIEW,      // Being reviewed by admin
        VERIFICATION_REQUESTED, // Additional verification needed
        APPROVED,          // Fully verified
        REJECTED,          // Verification failed
        SUSPENDED,         // Temporarily suspended
        REVOKED           // Permanently revoked
    }
    
    // Constructors
    public OfficerVerification() {
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public User getUser() {
        return user;
    }
    
    public void setUser(User user) {
        this.user = user;
    }
    
    public String getGovernmentId() {
        return governmentId;
    }
    
    public void setGovernmentId(String governmentId) {
        this.governmentId = governmentId;
    }
    
    public String getGovernmentIdType() {
        return governmentIdType;
    }
    
    public void setGovernmentIdType(String governmentIdType) {
        this.governmentIdType = governmentIdType;
    }
    
    public Department getDepartment() {
        return department;
    }
    
    public void setDepartment(Department department) {
        this.department = department;
    }
    
    public String getDesignation() {
        return designation;
    }
    
    public void setDesignation(String designation) {
        this.designation = designation;
    }
    
    public String getOfficeAddress() {
        return officeAddress;
    }
    
    public void setOfficeAddress(String officeAddress) {
        this.officeAddress = officeAddress;
    }
    
    public String getOfficePhone() {
        return officePhone;
    }
    
    public void setOfficePhone(String officePhone) {
        this.officePhone = officePhone;
    }
    
    public String getReportingOfficer() {
        return reportingOfficer;
    }
    
    public void setReportingOfficer(String reportingOfficer) {
        this.reportingOfficer = reportingOfficer;
    }
    
    public String getIdDocumentUrl() {
        return idDocumentUrl;
    }
    
    public void setIdDocumentUrl(String idDocumentUrl) {
        this.idDocumentUrl = idDocumentUrl;
    }
    
    public String getAppointmentLetterUrl() {
        return appointmentLetterUrl;
    }
    
    public void setAppointmentLetterUrl(String appointmentLetterUrl) {
        this.appointmentLetterUrl = appointmentLetterUrl;
    }
    
    public String getAuthorizationLetterUrl() {
        return authorizationLetterUrl;
    }
    
    public void setAuthorizationLetterUrl(String authorizationLetterUrl) {
        this.authorizationLetterUrl = authorizationLetterUrl;
    }
    
    public VerificationStatus getVerificationStatus() {
        return verificationStatus;
    }
    
    public void setVerificationStatus(VerificationStatus verificationStatus) {
        this.verificationStatus = verificationStatus;
    }
    
    public Long getVerifiedByAdminId() {
        return verifiedByAdminId;
    }
    
    public void setVerifiedByAdminId(Long verifiedByAdminId) {
        this.verifiedByAdminId = verifiedByAdminId;
    }
    
    public String getVerificationNotes() {
        return verificationNotes;
    }
    
    public void setVerificationNotes(String verificationNotes) {
        this.verificationNotes = verificationNotes;
    }
    
    public LocalDateTime getVerifiedAt() {
        return verifiedAt;
    }
    
    public void setVerifiedAt(LocalDateTime verifiedAt) {
        this.verifiedAt = verifiedAt;
    }
    
    public Boolean getEmailVerified() {
        return emailVerified;
    }
    
    public void setEmailVerified(Boolean emailVerified) {
        this.emailVerified = emailVerified;
    }
    
    public Boolean getPhoneVerified() {
        return phoneVerified;
    }
    
    public void setPhoneVerified(Boolean phoneVerified) {
        this.phoneVerified = phoneVerified;
    }
    
    public Boolean getPhysicalVerificationDone() {
        return physicalVerificationDone;
    }
    
    public void setPhysicalVerificationDone(Boolean physicalVerificationDone) {
        this.physicalVerificationDone = physicalVerificationDone;
    }
    
    public LocalDateTime getPhysicalVerificationDate() {
        return physicalVerificationDate;
    }
    
    public void setPhysicalVerificationDate(LocalDateTime physicalVerificationDate) {
        this.physicalVerificationDate = physicalVerificationDate;
    }
    
    public String getPhysicalVerificationLocation() {
        return physicalVerificationLocation;
    }
    
    public void setPhysicalVerificationLocation(String physicalVerificationLocation) {
        this.physicalVerificationLocation = physicalVerificationLocation;
    }
    
    public Integer getAccessLevel() {
        return accessLevel;
    }
    
    public void setAccessLevel(Integer accessLevel) {
        this.accessLevel = accessLevel;
    }
    
    public LocalDateTime getAccessExpiryDate() {
        return accessExpiryDate;
    }
    
    public void setAccessExpiryDate(LocalDateTime accessExpiryDate) {
        this.accessExpiryDate = accessExpiryDate;
    }
    
    public Boolean getIsActive() {
        return isActive;
    }
    
    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }
    
    public String getSuspensionReason() {
        return suspensionReason;
    }
    
    public void setSuspensionReason(String suspensionReason) {
        this.suspensionReason = suspensionReason;
    }
    
    public LocalDateTime getSuspendedAt() {
        return suspendedAt;
    }
    
    public void setSuspendedAt(LocalDateTime suspendedAt) {
        this.suspendedAt = suspendedAt;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
    
    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
