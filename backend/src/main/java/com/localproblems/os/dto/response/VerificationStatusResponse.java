package com.localproblems.os.dto.response;

import java.time.LocalDateTime;

/**
 * Response DTO for verification status check
 */
public class VerificationStatusResponse {
    
    private Boolean isVerified;
    private String status;
    private String message;
    private Integer accessLevel;
    private LocalDateTime accessExpiryDate;
    private Boolean accessExpired;
    private Integer completionPercentage;
    
    // Constructors
    public VerificationStatusResponse() {
    }
    
    public VerificationStatusResponse(Boolean isVerified, String status, String message) {
        this.isVerified = isVerified;
        this.status = status;
        this.message = message;
    }
    
    // Getters and Setters
    public Boolean getIsVerified() {
        return isVerified;
    }
    
    public void setIsVerified(Boolean isVerified) {
        this.isVerified = isVerified;
    }
    
    public String getStatus() {
        return status;
    }
    
    public void setStatus(String status) {
        this.status = status;
    }
    
    public String getMessage() {
        return message;
    }
    
    public void setMessage(String message) {
        this.message = message;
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
    
    public Boolean getAccessExpired() {
        return accessExpired;
    }
    
    public void setAccessExpired(Boolean accessExpired) {
        this.accessExpired = accessExpired;
    }
    
    public Integer getCompletionPercentage() {
        return completionPercentage;
    }
    
    public void setCompletionPercentage(Integer completionPercentage) {
        this.completionPercentage = completionPercentage;
    }
}
