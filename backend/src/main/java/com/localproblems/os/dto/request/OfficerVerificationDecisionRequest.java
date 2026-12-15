package com.localproblems.os.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

/**
 * Request DTO for admin to approve/reject officer verification
 */
public class OfficerVerificationDecisionRequest {
    
    @NotNull(message = "Verification ID is required")
    private Long verificationId;
    
    @NotBlank(message = "Decision is required")
    private String decision; // "APPROVE" or "REJECT"
    
    private String notes;
    
    private Integer accessLevel; // 1-4, only for approval
    
    private Integer accessValidityDays; // Days until access expires
    
    // Constructors
    public OfficerVerificationDecisionRequest() {
    }
    
    // Getters and Setters
    public Long getVerificationId() {
        return verificationId;
    }
    
    public void setVerificationId(Long verificationId) {
        this.verificationId = verificationId;
    }
    
    public String getDecision() {
        return decision;
    }
    
    public void setDecision(String decision) {
        this.decision = decision;
    }
    
    public String getNotes() {
        return notes;
    }
    
    public void setNotes(String notes) {
        this.notes = notes;
    }
    
    public Integer getAccessLevel() {
        return accessLevel;
    }
    
    public void setAccessLevel(Integer accessLevel) {
        this.accessLevel = accessLevel;
    }
    
    public Integer getAccessValidityDays() {
        return accessValidityDays;
    }
    
    public void setAccessValidityDays(Integer accessValidityDays) {
        this.accessValidityDays = accessValidityDays;
    }
}
