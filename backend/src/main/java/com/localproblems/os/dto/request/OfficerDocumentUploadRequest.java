package com.localproblems.os.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

/**
 * Request DTO for uploading officer verification documents
 */
public class OfficerDocumentUploadRequest {
    
    @NotNull(message = "Verification ID is required")
    private Long verificationId;
    
    @NotBlank(message = "Document type is required")
    private String documentType; // "ID_DOCUMENT", "APPOINTMENT_LETTER", "AUTHORIZATION_LETTER"
    
    @NotBlank(message = "Document URL is required")
    private String documentUrl;
    
    // Constructors
    public OfficerDocumentUploadRequest() {
    }
    
    public OfficerDocumentUploadRequest(Long verificationId, String documentType, String documentUrl) {
        this.verificationId = verificationId;
        this.documentType = documentType;
        this.documentUrl = documentUrl;
    }
    
    // Getters and Setters
    public Long getVerificationId() {
        return verificationId;
    }
    
    public void setVerificationId(Long verificationId) {
        this.verificationId = verificationId;
    }
    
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
}
