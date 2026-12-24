package com.localproblems.os.service;

import com.localproblems.os.entity.Issue;
import com.localproblems.os.entity.Notification;
import com.localproblems.os.repository.IssueRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

/**
 * Service for automatic priority escalation based on issue age and support count
 */
@Service
public class PriorityEscalationService {
    
    private static final Logger logger = LoggerFactory.getLogger(PriorityEscalationService.class);
    
    private final IssueRepository issueRepository;
    private final NotificationService notificationService;
    
    public PriorityEscalationService(IssueRepository issueRepository, 
                                    NotificationService notificationService) {
        this.issueRepository = issueRepository;
        this.notificationService = notificationService;
    }
    
    /**
     * Run priority escalation check every hour
     */
    @Scheduled(cron = "0 0 * * * *") // Every hour
    @Transactional
    public void escalateIssuePriorities() {
        logger.info("Starting automatic priority escalation check");
        
        List<Issue> openIssues = issueRepository.findByStatus(Issue.IssueStatus.OPEN);
        int escalatedCount = 0;
        
        for (Issue issue : openIssues) {
            boolean escalated = checkAndEscalate(issue);
            if (escalated) {
                escalatedCount++;
            }
        }
        
        logger.info("Priority escalation complete. Escalated {} issues", escalatedCount);
    }
    
    /**
     * Check if an issue needs priority escalation
     */
    private boolean checkAndEscalate(Issue issue) {
        Issue.Severity currentSeverity = issue.getSeverity();
        Issue.Severity newSeverity = calculateNewSeverity(issue);
        
        if (newSeverity != currentSeverity && newSeverity.ordinal() > currentSeverity.ordinal()) {
            issue.setSeverity(newSeverity);
            issueRepository.save(issue);
            
            // Notify assigned officer if exists
            if (issue.getAssignedOfficer() != null) {
                notifyOfficerOfEscalation(issue);
            }
            
            logger.info("Issue #{} escalated from {} to {}", 
                       issue.getId(), currentSeverity, newSeverity);
            return true;
        }
        
        return false;
    }
    
    /**
     * Calculate new severity based on age, support count, and category
     */
    private Issue.Severity calculateNewSeverity(Issue issue) {
        Issue.Severity currentSeverity = issue.getSeverity();
        
        // Calculate issue age in hours
        long ageInHours = ChronoUnit.HOURS.between(issue.getCreatedAt(), LocalDateTime.now());
        
        // Get support count (community votes)
        int supportCount = issue.getSupportCount() != null ? issue.getSupportCount() : 0;
        
        // Escalation rules
        
        // Rule 1: High community support (10+ votes) -> escalate to HIGH
        if (supportCount >= 10 && currentSeverity.ordinal() < Issue.Severity.HIGH.ordinal()) {
            return Issue.Severity.HIGH;
        }
        
        // Rule 2: Very high support (25+ votes) -> escalate to CRITICAL
        if (supportCount >= 25 && currentSeverity.ordinal() < Issue.Severity.CRITICAL.ordinal()) {
            return Issue.Severity.CRITICAL;
        }
        
        // Rule 3: Age-based escalation
        // LOW issues: escalate to MEDIUM after 72 hours
        if (currentSeverity == Issue.Severity.LOW && ageInHours >= 72) {
            return Issue.Severity.MEDIUM;
        }
        
        // MEDIUM issues: escalate to HIGH after 48 hours
        if (currentSeverity == Issue.Severity.MEDIUM && ageInHours >= 48) {
            return Issue.Severity.HIGH;
        }
        
        // HIGH issues: escalate to CRITICAL after 24 hours
        if (currentSeverity == Issue.Severity.HIGH && ageInHours >= 24) {
            return Issue.Severity.CRITICAL;
        }
        
        return currentSeverity;
    }
    
    /**
     * Notify officer about priority escalation
     */
    private void notifyOfficerOfEscalation(Issue issue) {
        try {
            String message = String.format(
                "Issue #%d has been escalated to %s priority. Immediate attention required.",
                issue.getId(),
                issue.getSeverity().name()
            );
            
            notificationService.createNotification(
                issue.getAssignedOfficer(),
                Notification.NotificationType.ISSUE_UPDATED,
                "Priority Escalation Alert",
                message,
                issue.getId()
            );
        } catch (Exception e) {
            logger.error("Failed to notify officer of escalation for issue #{}", issue.getId(), e);
        }
    }
    
    /**
     * Calculate priority score for ranking issues
     */
    public double calculatePriorityScore(Issue issue) {
        // Base score from severity
        double baseScore = switch (issue.getSeverity()) {
            case LOW -> 1.0;
            case MEDIUM -> 2.0;
            case HIGH -> 3.0;
            case CRITICAL -> 5.0;
        };
        
        // Age multiplier (older issues get higher score)
        long ageInHours = ChronoUnit.HOURS.between(issue.getCreatedAt(), LocalDateTime.now());
        double ageMultiplier = 1.0 + (ageInHours / 24.0 * 0.1); // +10% per day
        
        // Community support multiplier
        int supportCount = issue.getSupportCount() != null ? issue.getSupportCount() : 0;
        double supportMultiplier = 1.0 + (supportCount * 0.05); // +5% per vote
        
        return baseScore * ageMultiplier * supportMultiplier;
    }
}
