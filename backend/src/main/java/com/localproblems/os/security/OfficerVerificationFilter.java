package com.localproblems.os.security;

import com.localproblems.os.entity.OfficerVerification;
import com.localproblems.os.entity.User;
import com.localproblems.os.repository.UserRepository;
import com.localproblems.os.service.OfficerVerificationService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

/**
 * Filter to verify that officers and admins have been verified before allowing access
 * Citizens are not affected by this filter
 */
@Component
public class OfficerVerificationFilter extends OncePerRequestFilter {
    
    @Autowired
    private OfficerVerificationService verificationService;
    
    @Autowired
    private UserRepository userRepository;
    
    // Endpoints that don't require verification check
    private static final List<String> EXCLUDED_PATHS = Arrays.asList(
            "/api/auth/",
            "/api/otp/",
            "/api/verification/register",
            "/api/verification/status",
            "/api/verification/documents",
            "/swagger-ui",
            "/v3/api-docs",
            "/actuator"
    );
    
    @Override
    protected void doFilterInternal(HttpServletRequest request, 
                                   HttpServletResponse response, 
                                   FilterChain filterChain) 
            throws ServletException, IOException {
        
        String path = request.getRequestURI();
        
        // Skip verification check for excluded paths
        if (shouldSkipVerification(path)) {
            filterChain.doFilter(request, response);
            return;
        }
        
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        
        // If user is authenticated, check their role and verification status
        if (authentication != null && authentication.isAuthenticated() 
                && !authentication.getPrincipal().equals("anonymousUser")) {
            
            String email = authentication.getName();
            Optional<User> userOpt = userRepository.findByEmail(email);
            
            if (userOpt.isPresent()) {
                User user = userOpt.get();
                
                // Only check verification for OFFICER and ADMIN roles
                if (user.getRole() == User.UserRole.OFFICER || user.getRole() == User.UserRole.ADMIN) {
                    
                    Optional<OfficerVerification> verificationOpt = 
                            verificationService.getVerificationByUserId(user.getId());
                    
                    if (verificationOpt.isEmpty()) {
                        // No verification record found
                        response.setStatus(HttpServletResponse.SC_FORBIDDEN);
                        response.setContentType("application/json");
                        response.getWriter().write(
                                "{\"error\": \"Verification Required\", " +
                                "\"message\": \"Officer verification record not found. Please complete registration.\", " +
                                "\"code\": \"VERIFICATION_NOT_FOUND\"}"
                        );
                        return;
                    }
                    
                    OfficerVerification verification = verificationOpt.get();
                    
                    // Check if officer is active and verified
                    if (!verificationService.isOfficerActive(verification)) {
                        response.setStatus(HttpServletResponse.SC_FORBIDDEN);
                        response.setContentType("application/json");
                        
                        String message;
                        String code;
                        
                        if (verification.getVerificationStatus() == OfficerVerification.VerificationStatus.PENDING ||
                            verification.getVerificationStatus() == OfficerVerification.VerificationStatus.DOCUMENTS_SUBMITTED ||
                            verification.getVerificationStatus() == OfficerVerification.VerificationStatus.UNDER_REVIEW) {
                            message = "Your verification is pending. Please wait for admin approval.";
                            code = "VERIFICATION_PENDING";
                        } else if (verification.getVerificationStatus() == OfficerVerification.VerificationStatus.REJECTED) {
                            message = "Your verification was rejected. Reason: " + 
                                    (verification.getVerificationNotes() != null ? 
                                     verification.getVerificationNotes() : "Not specified");
                            code = "VERIFICATION_REJECTED";
                        } else if (verificationService.isAccessExpired(verification)) {
                            message = "Your access has expired. Please contact administrator to renew.";
                            code = "ACCESS_EXPIRED";
                        } else if (verification.getVerificationStatus() == OfficerVerification.VerificationStatus.SUSPENDED) {
                            message = "Your account has been suspended. Reason: " + 
                                    (verification.getSuspensionReason() != null ? 
                                     verification.getSuspensionReason() : "Not specified");
                            code = "ACCOUNT_SUSPENDED";
                        } else {
                            message = "Access denied. Please contact administrator.";
                            code = "ACCESS_DENIED";
                        }
                        
                        response.getWriter().write(
                                "{\"error\": \"Access Denied\", " +
                                "\"message\": \"" + message + "\", " +
                                "\"code\": \"" + code + "\", " +
                                "\"status\": \"" + verification.getVerificationStatus().name() + "\"}"
                        );
                        return;
                    }
                }
                // Citizens don't need verification check
            }
        }
        
        // Continue with the filter chain
        filterChain.doFilter(request, response);
    }
    
    /**
     * Check if the current path should skip verification
     */
    private boolean shouldSkipVerification(String path) {
        return EXCLUDED_PATHS.stream().anyMatch(path::startsWith);
    }
}
