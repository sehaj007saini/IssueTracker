package com.localproblems.os.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "users")
@EntityListeners(AuditingEntityListener.class)
@Data
@NoArgsConstructor
@AllArgsConstructor
public class User {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true, nullable = false)
    private String email;
    
    @Column(name = "password_hash", nullable = false)
    private String passwordHash;
    
    @Column(nullable = false)
    private String name;
    
    @Column(length = 20)
    private String phone;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, columnDefinition = "user_role")
    private UserRole role;
    
    @Column(name = "is_active")
    private Boolean isActive = true;
    
    // Anonymous ID for protecting user identity
    @Column(name = "anonymous_id", unique = true, nullable = false, length = 50)
    private String anonymousId;
    
    // Reputation and reporting metrics
    @Column(name = "reputation_score")
    private Integer reputationScore = 50;
    
    @Column(name = "total_reports")
    private Integer totalReports = 0;
    
    @Column(name = "verified_reports")
    private Integer verifiedReports = 0;
    
    @Column(name = "rejected_reports")
    private Integer rejectedReports = 0;
    
    @Column(name = "spam_flags")
    private Integer spamFlags = 0;
    
    @Column(name = "last_report_time")
    private LocalDateTime lastReportTime;
    
    @CreatedDate
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;
    
    @LastModifiedDate
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    public enum UserRole {
        CITIZEN, OFFICER, ADMIN
    }
}
