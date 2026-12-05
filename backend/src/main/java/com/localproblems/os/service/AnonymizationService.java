package com.localproblems.os.service;

import com.localproblems.os.entity.User;
import org.springframework.stereotype.Service;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.util.Base64;
import java.util.HashMap;
import java.util.Map;

/**
 * Service to anonymize user data and protect citizen identity from government officials
 * 
 * Key Features:
 * - Generates anonymous IDs for citizens
 * - Masks personal information (email, phone, name)
 * - Role-based data filtering
 * - Whistleblower protection
 */
@Service
public class AnonymizationService {
    
    // Cache for consistent anonymous IDs per session
    private final Map<Long, String> anonymousIdCache = new HashMap<>();
    
    /**
     * Generate anonymous ID for citizen
     * Format: "CITIZEN-XXXX" where XXXX is first 8 chars of hashed user ID
     */
    public String generateAnonymousId(Long userId) {
        if (anonymousIdCache.containsKey(userId)) {
            return anonymousIdCache.get(userId);
        }
        
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(userId.toString().getBytes());
            String hashString = Base64.getUrlEncoder().encodeToString(hash);
            
            // Take first 8 characters for readability
            String anonymousId = "CITIZEN-" + hashString.substring(0, 8).toUpperCase();
            anonymousIdCache.put(userId, anonymousId);
            
            return anonymousId;
        } catch (NoSuchAlgorithmException e) {
            // Fallback to simple format
            return "CITIZEN-" + String.format("%08d", userId);
        }
    }
    
    /**
     * Get anonymized user data for government officials
     * Hides: email, phone, real name
     * Shows: anonymous ID, reputation score, role
     */
    public AnonymizedUserData anonymizeForOfficer(User user) {
        return AnonymizedUserData.builder()
                .anonymousId(generateAnonymousId(user.getId()))
                .displayName("Anonymous Citizen")
                .role("CITIZEN")
                .reputationScore(user.getReputationScore())
                .totalReports(user.getTotalReports())
                .verifiedReports(user.getVerifiedReports())
                .accountAgeDays(calculateAccountAgeDays(user))
                .build();
    }
    
    /**
     * Get anonymized user data for other citizens
     * Shows slightly more info than officers, but still protects identity
     */
    public AnonymizedUserData anonymizeForCitizen(User user) {
        return AnonymizedUserData.builder()
                .anonymousId(generateAnonymousId(user.getId()))
                .displayName("Community Member")
                .role("CITIZEN")
                .reputationScore(user.getReputationScore())
                .totalReports(user.getTotalReports())
                .verifiedReports(user.getVerifiedReports())
                .accountAgeDays(calculateAccountAgeDays(user))
                .build();
    }
    
    /**
     * Get full user data - only for admins and the user themselves
     */
    public FullUserData getFullData(User user) {
        return FullUserData.builder()
                .userId(user.getId())
                .email(maskEmail(user.getEmail())) // Partially masked
                .phone(maskPhone(user.getPhone()))  // Partially masked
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
     * Check if requesting user has permission to see real identity
     */
    public boolean canViewRealIdentity(User.UserRole requesterRole, User targetUser, Long requesterId) {
        // User can always see their own data
        if (targetUser.getId().equals(requesterId)) {
            return true;
        }
        
        // Only ADMIN can see other users' real identities
        return requesterRole == User.UserRole.ADMIN;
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
     * Clear cache (for testing or security)
     */
    public void clearCache() {
        anonymousIdCache.clear();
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
