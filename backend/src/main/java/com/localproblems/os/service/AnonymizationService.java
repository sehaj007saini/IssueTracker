package com.localproblems.os.service;

import com.localproblems.os.entity.User;
import com.localproblems.os.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;

/**
 * Service to anonymize user data and protect ALL user identities
 * 
 * Key Features:
 * - Generates anonymous IDs for ALL users (citizens, officers, admins)
 * - Stored in database for consistency
 * - Format: CITIZEN-XXXXXXXX, OFFICER-XXXXXXXX, ADMIN-XXXXXXXX
 * - Masks personal information (email, phone, name)
 * - Role-based data filtering
 * - Complete identity protection for everyone
 */
@Service
public class AnonymizationService {
    
    @Autowired
    private UserRepository userRepository;
    
    /**
     * Generate or retrieve anonymous ID for any user
     * Uses database-stored anonymous_id for consistency
     * Format: "CITIZEN-XXXX", "OFFICER-XXXX", "ADMIN-XXXX"
     */
    public String getAnonymousId(User user) {
        // Return stored anonymous ID from database
        if (user.getAnonymousId() != null && !user.getAnonymousId().isEmpty()) {
            return user.getAnonymousId();
        }
        
        // If not set (shouldn't happen after migration), generate one
        String anonymousId = generateAnonymousIdForUser(user);
        user.setAnonymousId(anonymousId);
        userRepository.save(user);
        
        return anonymousId;
    }
    
    /**
     * Generate anonymous ID for user based on their role
     * Format: "ROLE-XXXXXXXX" where XXXXXXXX is first 8 chars of hashed user ID
     */
    public String generateAnonymousIdForUser(User user) {
        try {
            String prefix = switch (user.getRole()) {
                case CITIZEN -> "CITIZEN";
                case OFFICER -> "OFFICER";
                case ADMIN -> "ADMIN";
            };
            
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest((user.getId().toString() + "salt_2026").getBytes());
            String hashString = Base64.getUrlEncoder().encodeToString(hash);
            
            // Take first 8 characters for readability
            return prefix + "-" + hashString.substring(0, 8).toUpperCase();
        } catch (NoSuchAlgorithmException e) {
            // Fallback to simple format
            String prefix = switch (user.getRole()) {
                case CITIZEN -> "CITIZEN";
                case OFFICER -> "OFFICER";
                case ADMIN -> "ADMIN";
            };
            return prefix + "-" + String.format("%08d", user.getId());
        }
    }
    
    /**
     * Legacy method - kept for backward compatibility
     * Now uses database-stored anonymous ID
     */
    @Deprecated
    public String generateAnonymousId(Long userId) {
        User user = userRepository.findById(userId).orElse(null);
        if (user != null) {
            return getAnonymousId(user);
        }
        
        // Fallback if user not found
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(userId.toString().getBytes());
            String hashString = Base64.getUrlEncoder().encodeToString(hash);
            return "USER-" + hashString.substring(0, 8).toUpperCase();
        } catch (NoSuchAlgorithmException e) {
            return "USER-" + String.format("%08d", userId);
        }
    }
    
    /**
     * Get anonymized user data for display to other users
     * Hides real identity, shows only anonymous ID
     */
    public AnonymizedUserData anonymizeForAnyUser(User user) {
        return AnonymizedUserData.builder()
                .anonymousId(getAnonymousId(user))
                .displayName(getAnonymousDisplayName(user))
                .role(user.getRole().name())
                .reputationScore(user.getReputationScore())
                .totalReports(user.getTotalReports())
                .verifiedReports(user.getVerifiedReports())
                .accountAgeDays(calculateAccountAgeDays(user))
                .build();
    }
    
    /**
     * Get display name based on role
     */
    private String getAnonymousDisplayName(User user) {
        return switch (user.getRole()) {
            case CITIZEN -> "Anonymous Citizen";
            case OFFICER -> "Government Officer";
            case ADMIN -> "System Administrator";
        };
    }
    
    /**
     * Get full user data - only for the user themselves
     * Even users cannot see other users' real identities
     */
    public FullUserData getFullData(User user) {
        return FullUserData.builder()
                .userId(user.getId())
                .anonymousId(getAnonymousId(user))
                .email(user.getEmail())  // Full email, not masked (only for self)
                .phone(user.getPhone())  // Full phone, not masked (only for self)
                .name(user.getName())
                .role(user.getRole().name())
                .reputationScore(user.getReputationScore())
                .totalReports(user.getTotalReports())
                .verifiedReports(user.getVerifiedReports())
                .rejectedReports(user.getRejectedReports())
                .spamFlags(user.getSpamFlags())
                .accountAgeDays(calculateAccountAgeDays(user))
                .isActive(user.getIsActive())
                .build();
    }
    
    /**
     * Get minimal data for admins reviewing users
     * Shows anonymous ID + masked personal data
     */
    public FullUserData getDataForAdminReview(User user) {
        return FullUserData.builder()
                .userId(user.getId())
                .anonymousId(getAnonymousId(user))
                .email(maskEmail(user.getEmail()))
                .phone(maskPhone(user.getPhone()))
                .name(maskName(user.getName()))
                .role(user.getRole().name())
                .reputationScore(user.getReputationScore())
                .totalReports(user.getTotalReports())
                .verifiedReports(user.getVerifiedReports())
                .rejectedReports(user.getRejectedReports())
                .spamFlags(user.getSpamFlags())
                .accountAgeDays(calculateAccountAgeDays(user))
                .isActive(user.getIsActive())
                .build();
    }
    
    /**
     * Check if requesting user has permission to see real identity
     * Now: Only users can see their OWN real data
     * Everyone else sees anonymous ID only
     */
    public boolean canViewRealIdentity(User.UserRole requesterRole, User targetUser, Long requesterId) {
        // User can ONLY see their own data
        return targetUser.getId().equals(requesterId);
    }
    
    /**
     * Mask name
     * Example: John Doe -> J*** D***
     */
    private String maskName(String name) {
        if (name == null || name.isEmpty()) {
            return "***";
        }
        
        String[] parts = name.split("\\s+");
        StringBuilder masked = new StringBuilder();
        
        for (int i = 0; i < parts.length; i++) {
            if (parts[i].length() > 0) {
                masked.append(parts[i].charAt(0)).append("***");
                if (i < parts.length - 1) {
                    masked.append(" ");
                }
            }
        }
        
        return masked.toString();
    }
    
    /**
     * Mask email address
     * Example: john.doe@example.com -> j***@example.com
     */
    private String maskEmail(String email) {
        if (email == null || email.isEmpty()) {
            return "***@***.***";
        }
        
        String[] parts = email.split("@");
        if (parts.length != 2) {
            return "***@***.***";
        }
        
        String username = parts[0];
        String domain = parts[1];
        
        if (username.length() <= 2) {
            return "***@" + domain;
        }
        
        return username.charAt(0) + "***@" + domain;
    }
    
    /**
     * Mask phone number
     * Example: +919876543210 -> +91***43210
     */
    private String maskPhone(String phone) {
        if (phone == null || phone.isEmpty()) {
            return "***-***-****";
        }
        
        if (phone.length() < 10) {
            return "***-***-****";
        }
        
        // Keep country code and last 4 digits
        if (phone.startsWith("+")) {
            String countryCode = phone.substring(0, 3); // e.g., +91
            String lastFour = phone.substring(phone.length() - 5);
            return countryCode + "***" + lastFour;
        }
        
        String lastFour = phone.substring(phone.length() - 4);
        return "***-***-" + lastFour;
    }
    
    /**
     * Calculate account age in days
     */
    private long calculateAccountAgeDays(User user) {
        if (user.getCreatedAt() == null) {
            return 0;
        }
        return java.time.Duration.between(
                user.getCreatedAt(),
                java.time.LocalDateTime.now()
        ).toDays();
    }
    
    /**
     * No longer needed - anonymous IDs stored in database
     */
    @Deprecated
    public void clearCache() {
        // No-op: IDs are now stored in database, not cached
    }
    
    // DTO Classes
    
    public static class AnonymizedUserData {
        private String anonymousId;
        private String displayName;
        private String role;
        private Integer reputationScore;
        private Integer totalReports;
        private Integer verifiedReports;
        private Long accountAgeDays;
        
        public static Builder builder() {
            return new Builder();
        }
        
        public static class Builder {
            private String anonymousId;
            private String displayName;
            private String role;
            private Integer reputationScore;
            private Integer totalReports;
            private Integer verifiedReports;
            private Long accountAgeDays;
            
            public Builder anonymousId(String anonymousId) {
                this.anonymousId = anonymousId;
                return this;
            }
            
            public Builder displayName(String displayName) {
                this.displayName = displayName;
                return this;
            }
            
            public Builder role(String role) {
                this.role = role;
                return this;
            }
            
            public Builder reputationScore(Integer reputationScore) {
                this.reputationScore = reputationScore;
                return this;
            }
            
            public Builder totalReports(Integer totalReports) {
                this.totalReports = totalReports;
                return this;
            }
            
            public Builder verifiedReports(Integer verifiedReports) {
                this.verifiedReports = verifiedReports;
                return this;
            }
            
            public Builder accountAgeDays(Long accountAgeDays) {
                this.accountAgeDays = accountAgeDays;
                return this;
            }
            
            public AnonymizedUserData build() {
                AnonymizedUserData data = new AnonymizedUserData();
                data.anonymousId = this.anonymousId;
                data.displayName = this.displayName;
                data.role = this.role;
                data.reputationScore = this.reputationScore;
                data.totalReports = this.totalReports;
                data.verifiedReports = this.verifiedReports;
                data.accountAgeDays = this.accountAgeDays;
                return data;
            }
        }
        
        // Getters
        public String getAnonymousId() { return anonymousId; }
        public String getDisplayName() { return displayName; }
        public String getRole() { return role; }
        public Integer getReputationScore() { return reputationScore; }
        public Integer getTotalReports() { return totalReports; }
        public Integer getVerifiedReports() { return verifiedReports; }
        public Long getAccountAgeDays() { return accountAgeDays; }
    }
    
    public static class FullUserData {
        private Long userId;
        private String anonymousId;
        private String email;
        private String phone;
        private String name;
        private String role;
        private Integer reputationScore;
        private Integer totalReports;
        private Integer verifiedReports;
        private Integer rejectedReports;
        private Integer spamFlags;
        private Long accountAgeDays;
        private Boolean isActive;
        
        public static Builder builder() {
            return new Builder();
        }
        
        public static class Builder {
            private Long userId;
            private String anonymousId;
            private String email;
            private String phone;
            private String name;
            private String role;
            private Integer reputationScore;
            private Integer totalReports;
            private Integer verifiedReports;
            private Integer rejectedReports;
            private Integer spamFlags;
            private Long accountAgeDays;
            private Boolean isActive;
            
            public Builder userId(Long userId) {
                this.userId = userId;
                return this;
            }
            
            public Builder anonymousId(String anonymousId) {
                this.anonymousId = anonymousId;
                return this;
            }
            
            public Builder email(String email) {
                this.email = email;
                return this;
            }
            
            public Builder phone(String phone) {
                this.phone = phone;
                return this;
            }
            
            public Builder name(String name) {
                this.name = name;
                return this;
            }
            
            public Builder role(String role) {
                this.role = role;
                return this;
            }
            
            public Builder reputationScore(Integer reputationScore) {
                this.reputationScore = reputationScore;
                return this;
            }
            
            public Builder totalReports(Integer totalReports) {
                this.totalReports = totalReports;
                return this;
            }
            
            public Builder verifiedReports(Integer verifiedReports) {
                this.verifiedReports = verifiedReports;
                return this;
            }
            
            public Builder rejectedReports(Integer rejectedReports) {
                this.rejectedReports = rejectedReports;
                return this;
            }
            
            public Builder spamFlags(Integer spamFlags) {
                this.spamFlags = spamFlags;
                return this;
            }
            
            public Builder accountAgeDays(Long accountAgeDays) {
                this.accountAgeDays = accountAgeDays;
                return this;
            }
            
            public Builder isActive(Boolean isActive) {
                this.isActive = isActive;
                return this;
            }
            
            public FullUserData build() {
                FullUserData data = new FullUserData();
                data.userId = this.userId;
                data.anonymousId = this.anonymousId;
                data.email = this.email;
                data.phone = this.phone;
                data.name = this.name;
                data.role = this.role;
                data.reputationScore = this.reputationScore;
                data.totalReports = this.totalReports;
                data.verifiedReports = this.verifiedReports;
                data.rejectedReports = this.rejectedReports;
                data.spamFlags = this.spamFlags;
                data.accountAgeDays = this.accountAgeDays;
                data.isActive = this.isActive;
                return data;
            }
        }
        
        // Getters
        public Long getUserId() { return userId; }
        public String getAnonymousId() { return anonymousId; }
        public String getEmail() { return email; }
        public String getPhone() { return phone; }
        public String getName() { return name; }
        public String getRole() { return role; }
        public Integer getReputationScore() { return reputationScore; }
        public Integer getTotalReports() { return totalReports; }
        public Integer getVerifiedReports() { return verifiedReports; }
        public Integer getRejectedReports() { return rejectedReports; }
        public Integer getSpamFlags() { return spamFlags; }
        public Long getAccountAgeDays() { return accountAgeDays; }
        public Boolean getIsActive() { return isActive; }
    }
}
