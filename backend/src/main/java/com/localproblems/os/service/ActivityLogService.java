package com.localproblems.os.service;

import com.localproblems.os.entity.ActivityLog;
import com.localproblems.os.entity.User;
import com.localproblems.os.repository.ActivityLogRepository;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

/**
 * Service for logging user activities
 * Provides audit trail for security and compliance
 */
@Service
public class ActivityLogService {
    
    @Autowired
    private ActivityLogRepository activityLogRepository;
    
    /**
     * Log user action asynchronously
     */
    @Async
    public void logActivity(User user, String action, String description, HttpServletRequest request) {
        ActivityLog log = new ActivityLog(action, description);
        
        if (user != null) {
            log.setUserId(user.getId());
            log.setAnonymousId(user.getAnonymousId());
        }
        
        if (request != null) {
            log.setIpAddress(getClientIP(request));
            log.setUserAgent(request.getHeader("User-Agent"));
            log.setRequestMethod(request.getMethod());
            log.setRequestUrl(request.getRequestURI());
        }
        
        activityLogRepository.save(log);
    }
    
    /**
     * Log action with severity
     */
    @Async
    public void logActivity(User user, String action, String description, 
                           ActivityLog.Severity severity, HttpServletRequest request) {
        ActivityLog log = new ActivityLog(action, description);
        log.setSeverity(severity);
        
        if (user != null) {
            log.setUserId(user.getId());
            log.setAnonymousId(user.getAnonymousId());
        }
        
        if (request != null) {
            log.setIpAddress(getClientIP(request));
            log.setUserAgent(request.getHeader("User-Agent"));
            log.setRequestMethod(request.getMethod());
            log.setRequestUrl(request.getRequestURI());
        }
        
        activityLogRepository.save(log);
    }
    
    /**
     * Log authentication attempt
     */
    public void logAuthAttempt(String email, boolean success, String ipAddress) {
        ActivityLog log = new ActivityLog();
        log.setAction(success ? "LOGIN_SUCCESS" : "LOGIN_FAILED");
        log.setDescription("Login attempt for: " + email);
        log.setSeverity(success ? ActivityLog.Severity.INFO : ActivityLog.Severity.WARNING);
        log.setIpAddress(ipAddress);
        
        activityLogRepository.save(log);
    }
    
    /**
     * Log officer verification decision
     */
    public void logVerificationDecision(Long adminId, Long officerId, String decision) {
        ActivityLog log = new ActivityLog();
        log.setUserId(adminId);
        log.setAction("OFFICER_VERIFICATION");
        log.setDescription(String.format("Admin verified officer %d: %s", officerId, decision));
        log.setSeverity(ActivityLog.Severity.INFO);
        
        activityLogRepository.save(log);
    }
    
    /**
     * Get activity logs for user
     */
    public Page<ActivityLog> getUserActivity(Long userId, Pageable pageable) {
        return activityLogRepository.findByUserId(userId, pageable);
    }
    
    /**
     * Get suspicious activities
     */
    public List<ActivityLog> getSuspiciousActivity(int limit) {
        return activityLogRepository.findSuspiciousActivity(
                Pageable.ofSize(limit)
        );
    }
    
    /**
     * Check if user action is suspicious (rate-based detection)
     */
    public boolean isActionSuspicious(Long userId, String action, int threshold, int minutes) {
        LocalDateTime since = LocalDateTime.now().minusMinutes(minutes);
        long count = activityLogRepository.countUserActionsSince(userId, action, since);
        return count > threshold;
    }
    
    /**
     * Get client IP address
     */
    private String getClientIP(HttpServletRequest request) {
        String xfHeader = request.getHeader("X-Forwarded-For");
        if (xfHeader == null) {
            return request.getRemoteAddr();
        }
        return xfHeader.split(",")[0];
    }
}
