package com.localproblems.os.dto.response;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Response DTO for officer verification details
 */
public class OfficerVerificationResponse {
    
    private Long id;
    private Long userId;
    private String userEmail;
    private String userName;
    private String governmentId;
    private String governmentIdType;
    private String departmentName;
    private String designation;
    private String officeAddress;
    private String officePhone;
    private String reportingOfficer;
    private String verificationStatus;
    private Boolean emailVerified;
    private Boolean phoneVerified;
    private Boolean physicalVerificationDone;
    private LocalDateTime physicalVerificationDate;
    private Integer accessLevel;
    private LocalDateTime accessExpiryDate;
    private Boolean isActive;
    private String verificationNotes;
    private LocalDateTime createdAt;
    private LocalDateTime verifiedAt;
    private List<DocumentInfo> documents;
    private VerificationProgress progress;
    
    // Constructors
    public OfficerVerificationResponse() {
    }
    
    // Nested class for document info
    public static class DocumentInfo {
        private String documentType;
        private String documentUrl;
        private Boolean uploaded;
        
        public DocumentInfo() {
        }
        
        public DocumentInfo(String documentType, String documentUrl, Boolean uploaded) {
            this.documentType = documentType;
            this.documentUrl = documentUrl;
            this.uploaded = uploaded;
        }
        
        // Getters and Setters
        public String getDocumentType() {
            return documentType;
        }
        
        public void setDocumentType(String documentType) {
            this.documentType = documentType;
        }
        
        public String getDocumentUrl() {
            return documentUrl;
        }
        
        public void setDocumentUrl(String documentUrl) {
            this.documentUrl = documentUrl;
        }
        
        public Boolean getUploaded() {
            return uploaded;
        }
        
        public void setUploaded(Boolean uploaded) {
            this.uploaded = uploaded;
        }
    }
    
    // Nested class for verification progress
    public static class VerificationProgress {
        private Integer completionPercentage;
        private List<String> completedSteps;
        private List<String> pendingSteps;
        private List<String> failedSteps;
        private Boolean canApprove;
        
        public VerificationProgress() {
        }
        
        // Getters and Setters
        public Integer getCompletionPercentage() {
            return completionPercentage;
        }
        
        public void setCompletionPercentage(Integer completionPercentage) {
            this.completionPercentage = completionPercentage;
        }
        
        public List<String> getCompletedSteps() {
            return completedSteps;
        }
        
        public void setCompletedSteps(List<String> completedSteps) {
            this.completedSteps = completedSteps;
        }
        
        public List<String> getPendingSteps() {
            return pendingSteps;
        }
        
        public void setPendingSteps(List<String> pendingSteps) {
            this.pendingSteps = pendingSteps;
        }
        
        public List<String> getFailedSteps() {
            return failedSteps;
        }
        
        public void setFailedSteps(List<String> failedSteps) {
            this.failedSteps = failedSteps;
        }
        
        public Boolean getCanApprove() {
            return canApprove;
        }
        
        public void setCanApprove(Boolean canApprove) {
            this.canApprove = canApprove;
        }
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public Long getUserId() {
        return userId;
    }
    
    public void setUserId(Long userId) {
        this.userId = userId;
    }
    
    public String getUserEmail() {
        return userEmail;
    }
    
    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }
    
    public String getUserName() {
        return userName;
    }
    
    public void setUserName(String userName) {
        this.userName = userName;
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
    
    public String getDepartmentName() {
        return departmentName;
    }
    
    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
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
    
    public String getVerificationStatus() {
        return verificationStatus;
    }
    
    public void setVerificationStatus(String verificationStatus) {
        this.verificationStatus = verificationStatus;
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
    
    public String getVerificationNotes() {
        return verificationNotes;
    }
    
    public void setVerificationNotes(String verificationNotes) {
        this.verificationNotes = verificationNotes;
    }
    
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
    
    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
    
    public LocalDateTime getVerifiedAt() {
        return verifiedAt;
    }
    
    public void setVerifiedAt(LocalDateTime verifiedAt) {
        this.verifiedAt = verifiedAt;
    }
    
    public List<DocumentInfo> getDocuments() {
        return documents;
    }
    
    public void setDocuments(List<DocumentInfo> documents) {
        this.documents = documents;
    }
    
    public VerificationProgress getProgress() {
        return progress;
    }
    
    public void setProgress(VerificationProgress progress) {
        this.progress = progress;
    }
}
