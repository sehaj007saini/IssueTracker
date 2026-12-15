package com.localproblems.os.controller;

import com.localproblems.os.dto.request.OfficerDocumentUploadRequest;
import com.localproblems.os.dto.request.OfficerRegistrationRequest;
import com.localproblems.os.dto.request.OfficerVerificationDecisionRequest;
import com.localproblems.os.dto.response.OfficerVerificationResponse;
import com.localproblems.os.dto.response.VerificationStatusResponse;
import com.localproblems.os.entity.OfficerVerification;
import com.localproblems.os.entity.User;
import com.localproblems.os.repository.UserRepository;
import com.localproblems.os.service.OfficerVerificationService;
import com.localproblems.os.service.OfficerVerificationService.VerificationChecklist;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Controller for officer/admin verification management
 */
@RestController
@RequestMapping("/api/verification")
@Tag(name = "Officer Verification", description = "Officer and Admin verification management endpoints")
public class OfficerVerificationController {
    
    @Autowired
    private OfficerVerificationService verificationService;
    
    @Autowired
    private UserRepository userRepository;
    
    /**
     * Register new officer/admin for verification
     */
    @PostMapping("/register")
    @Operation(summary = "Register officer/admin", description = "Register new government officer or admin for verification")
    public ResponseEntity<OfficerVerificationResponse> registerOfficer(
            @Valid @RequestBody OfficerRegistrationRequest request) {
        
        OfficerVerification verification = verificationService.registerOfficer(
                request.getEmail(),
                request.getPassword(),
                request.getName(),
                request.getPhone(),
                request.getGovernmentId(),
                request.getGovernmentIdType(),
                request.getDepartmentId(),
                request.getDesignation(),
                request.getOfficeAddress(),
                request.getOfficePhone(),
                request.getReportingOfficer()
        );
        
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(mapToResponse(verification));
    }
    
    /**
     * Upload verification document
     */
    @PostMapping("/documents")
    @Operation(summary = "Upload verification document", description = "Upload required documents for verification")
    public ResponseEntity<OfficerVerificationResponse> uploadDocument(
            @Valid @RequestBody OfficerDocumentUploadRequest request) {
        
        OfficerVerification verification = verificationService.uploadDocument(
                request.getVerificationId(),
                request.getDocumentType(),
                request.getDocumentUrl()
        );
        
        return ResponseEntity.ok(mapToResponse(verification));
    }
    
    /**
     * Get own verification status (for officers)
     */
    @GetMapping("/status")
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Get verification status", description = "Get current user's verification status")
    public ResponseEntity<VerificationStatusResponse> getVerificationStatus(Authentication authentication) {
        
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        OfficerVerification verification = verificationService.getVerificationByUserId(user.getId())
                .orElse(null);
        
        if (verification == null) {
            return ResponseEntity.ok(new VerificationStatusResponse(
                    false, "NOT_FOUND", "No verification record found"
            ));
        }
        
        VerificationChecklist checklist = verificationService.performVerificationCheck(verification);
        boolean isActive = verificationService.isOfficerActive(verification);
        boolean isExpired = verificationService.isAccessExpired(verification);
        
        VerificationStatusResponse response = new VerificationStatusResponse();
        response.setIsVerified(isActive);
        response.setStatus(verification.getVerificationStatus().name());
        response.setAccessLevel(verification.getAccessLevel());
        response.setAccessExpiryDate(verification.getAccessExpiryDate());
        response.setAccessExpired(isExpired);
        response.setCompletionPercentage(checklist.getCompletionPercentage());
        
        if (isActive) {
            response.setMessage("Verification approved. Access granted.");
        } else if (verification.getVerificationStatus() == OfficerVerification.VerificationStatus.REJECTED) {
            response.setMessage("Verification rejected: " + verification.getVerificationNotes());
        } else {
            response.setMessage("Verification pending. Completion: " + 
                              checklist.getCompletionPercentage() + "%");
        }
        
        return ResponseEntity.ok(response);
    }
    
    /**
     * Get all pending verifications (admin only)
     */
    @GetMapping("/pending")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get pending verifications", description = "Get all pending officer verifications (Admin only)")
    public ResponseEntity<List<OfficerVerificationResponse>> getPendingVerifications() {
        
        List<OfficerVerification> verifications = verificationService.getAllPendingVerifications();
        List<OfficerVerificationResponse> responses = verifications.stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(responses);
    }
    
    /**
     * Get verification by ID (admin only)
     */
    @GetMapping("/{verificationId}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get verification details", description = "Get verification details by ID (Admin only)")
    public ResponseEntity<OfficerVerificationResponse> getVerificationById(
            @PathVariable Long verificationId) {
        
        OfficerVerification verification = verificationService.getVerificationById(verificationId);
        return ResponseEntity.ok(mapToResponse(verification));
    }
    
    /**
     * Approve or reject verification (admin only)
     */
    @PostMapping("/decision")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Approve/Reject verification", description = "Approve or reject officer verification (Admin only)")
    public ResponseEntity<OfficerVerificationResponse> makeDecision(
            @Valid @RequestBody OfficerVerificationDecisionRequest request,
            Authentication authentication) {
        
        String email = authentication.getName();
        User admin = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Admin not found"));
        
        OfficerVerification verification;
        
        if ("APPROVE".equalsIgnoreCase(request.getDecision())) {
            verification = verificationService.approveVerification(
                    request.getVerificationId(),
                    admin.getId(),
                    request.getNotes(),
                    request.getAccessLevel() != null ? request.getAccessLevel() : 2,
                    request.getAccessValidityDays() != null ? request.getAccessValidityDays() : 365
            );
        } else if ("REJECT".equalsIgnoreCase(request.getDecision())) {
            verification = verificationService.rejectVerification(
                    request.getVerificationId(),
                    admin.getId(),
                    request.getNotes() != null ? request.getNotes() : "Verification rejected"
            );
        } else {
            return ResponseEntity.badRequest().build();
        }
        
        return ResponseEntity.ok(mapToResponse(verification));
    }
    
    /**
     * Mark email as verified
     */
    @PostMapping("/{verificationId}/verify-email")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Verify email", description = "Mark officer email as verified (Admin only)")
    public ResponseEntity<String> verifyEmail(@PathVariable Long verificationId) {
        verificationService.markEmailVerified(verificationId);
        return ResponseEntity.ok("Email marked as verified");
    }
    
    /**
     * Mark phone as verified
     */
    @PostMapping("/{verificationId}/verify-phone")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Verify phone", description = "Mark officer phone as verified (Admin only)")
    public ResponseEntity<String> verifyPhone(@PathVariable Long verificationId) {
        verificationService.markPhoneVerified(verificationId);
        return ResponseEntity.ok("Phone marked as verified");
    }
    
    /**
     * Record physical verification
     */
    @PostMapping("/{verificationId}/physical-verification")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Record physical verification", description = "Record physical verification completion (Admin only)")
    public ResponseEntity<String> recordPhysicalVerification(
            @PathVariable Long verificationId,
            @RequestParam String location) {
        
        verificationService.recordPhysicalVerification(verificationId, location);
        return ResponseEntity.ok("Physical verification recorded");
    }
    
    /**
     * Map entity to response DTO
     */
    private OfficerVerificationResponse mapToResponse(OfficerVerification verification) {
        OfficerVerificationResponse response = new OfficerVerificationResponse();
        
        response.setId(verification.getId());
        response.setUserId(verification.getUser().getId());
        response.setUserEmail(verification.getUser().getEmail());
        response.setUserName(verification.getUser().getName());
        response.setGovernmentId(verification.getGovernmentId());
        response.setGovernmentIdType(verification.getGovernmentIdType());
        response.setDepartmentName(verification.getDepartment() != null ? 
                                   verification.getDepartment().getName() : null);
        response.setDesignation(verification.getDesignation());
        response.setOfficeAddress(verification.getOfficeAddress());
        response.setOfficePhone(verification.getOfficePhone());
        response.setReportingOfficer(verification.getReportingOfficer());
        response.setVerificationStatus(verification.getVerificationStatus().name());
        response.setEmailVerified(verification.getEmailVerified());
        response.setPhoneVerified(verification.getPhoneVerified());
        response.setPhysicalVerificationDone(verification.getPhysicalVerificationDone());
        response.setPhysicalVerificationDate(verification.getPhysicalVerificationDate());
        response.setAccessLevel(verification.getAccessLevel());
        response.setAccessExpiryDate(verification.getAccessExpiryDate());
        response.setIsActive(verification.getIsActive());
        response.setVerificationNotes(verification.getVerificationNotes());
        response.setCreatedAt(verification.getCreatedAt());
        response.setVerifiedAt(verification.getVerifiedAt());
        
        // Map documents
        List<OfficerVerificationResponse.DocumentInfo> documents = new ArrayList<>();
        documents.add(new OfficerVerificationResponse.DocumentInfo(
                "ID_DOCUMENT", 
                verification.getIdDocumentUrl(), 
                verification.getIdDocumentUrl() != null
        ));
        documents.add(new OfficerVerificationResponse.DocumentInfo(
                "APPOINTMENT_LETTER", 
                verification.getAppointmentLetterUrl(), 
                verification.getAppointmentLetterUrl() != null
        ));
        documents.add(new OfficerVerificationResponse.DocumentInfo(
                "AUTHORIZATION_LETTER", 
                verification.getAuthorizationLetterUrl(), 
                verification.getAuthorizationLetterUrl() != null
        ));
        response.setDocuments(documents);
        
        // Map progress
        VerificationChecklist checklist = verificationService.performVerificationCheck(verification);
        OfficerVerificationResponse.VerificationProgress progress = 
                new OfficerVerificationResponse.VerificationProgress();
        progress.setCompletionPercentage(checklist.getCompletionPercentage());
        progress.setCompletedSteps(checklist.getPassed());
        progress.setPendingSteps(checklist.getPending());
        progress.setFailedSteps(checklist.getFailed());
        progress.setCanApprove(checklist.canApprove());
        response.setProgress(progress);
        
        return response;
    }
}
