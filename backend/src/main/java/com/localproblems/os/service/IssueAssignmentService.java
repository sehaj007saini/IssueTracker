package com.localproblems.os.service;

import com.localproblems.os.entity.Department;
import com.localproblems.os.entity.Issue;
import com.localproblems.os.entity.Notification;
import com.localproblems.os.entity.User;
import com.localproblems.os.exception.ResourceNotFoundException;
import com.localproblems.os.repository.IssueRepository;
import com.localproblems.os.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Random;

/**
 * Service for intelligent issue assignment to officers
 */
@Service
public class IssueAssignmentService {
    
    private static final Logger logger = LoggerFactory.getLogger(IssueAssignmentService.class);
    
    private final IssueRepository issueRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;
    private final Random random = new Random();
    
    public IssueAssignmentService(IssueRepository issueRepository,
                                 UserRepository userRepository,
                                 NotificationService notificationService) {
        this.issueRepository = issueRepository;
        this.userRepository = userRepository;
        this.notificationService = notificationService;
    }
    
    /**
     * Manually assign issue to a specific officer
     */
    @Transactional
    public Issue assignToOfficer(Long issueId, Long officerId) {
        Issue issue = issueRepository.findById(issueId)
            .orElseThrow(() -> new ResourceNotFoundException("Issue not found"));
        
        User officer = userRepository.findById(officerId)
            .orElseThrow(() -> new ResourceNotFoundException("Officer not found"));
        
        if (officer.getRole() != User.UserRole.OFFICER && officer.getRole() != User.UserRole.ADMIN) {
            throw new IllegalArgumentException("User is not an officer");
        }
        
        issue.setAssignedOfficer(officer);
        issue.setStatus(Issue.IssueStatus.ASSIGNED);
        
        Issue savedIssue = issueRepository.save(issue);
        
        // Send notification to officer
        notifyOfficerOfAssignment(officer, issue);
        
        logger.info("Issue #{} assigned to officer #{}", issueId, officerId);
        return savedIssue;
    }
    
    /**
     * Auto-assign issue based on department and workload
     */
    @Transactional
    public Issue autoAssignIssue(Long issueId) {
        Issue issue = issueRepository.findById(issueId)
            .orElseThrow(() -> new ResourceNotFoundException("Issue not found"));
        
        if (issue.getAssignedOfficer() != null) {
            logger.info("Issue #{} already assigned", issueId);
            return issue;
        }
        
        // Find best officer for assignment
        User bestOfficer = findBestOfficerForIssue(issue);
        
        if (bestOfficer != null) {
            return assignToOfficer(issueId, bestOfficer.getId());
        }
        
        logger.warn("No suitable officer found for issue #{}", issueId);
        return issue;
    }
    
    /**
     * Find the best officer to assign an issue to
     * Based on: department, current workload, and geographic proximity
     */
    private User findBestOfficerForIssue(Issue issue) {
        Department department = issue.getDepartment();
        
        // Get all officers (or filter by department if needed)
        List<User> officers = userRepository.findByRole(User.UserRole.OFFICER);
        
        if (officers.isEmpty()) {
            return null;
        }
        
        // For now, use simple round-robin with workload consideration
        User bestOfficer = null;
        int minWorkload = Integer.MAX_VALUE;
        
        for (User officer : officers) {
            int workload = getOfficerWorkload(officer.getId());
            
            if (workload < minWorkload) {
                minWorkload = workload;
                bestOfficer = officer;
            }
        }
        
        return bestOfficer;
    }
    
    /**
     * Get current workload (number of active issues) for an officer
     */
    private int getOfficerWorkload(Long officerId) {
        List<Issue.IssueStatus> activeStatuses = List.of(
            Issue.IssueStatus.ASSIGNED,
            Issue.IssueStatus.IN_PROGRESS
        );
        
        return issueRepository.countByAssignedOfficerIdAndStatusIn(officerId, activeStatuses);
    }
    
    /**
     * Unassign issue from officer
     */
    @Transactional
    public Issue unassignIssue(Long issueId) {
        Issue issue = issueRepository.findById(issueId)
            .orElseThrow(() -> new ResourceNotFoundException("Issue not found"));
        
        if (issue.getAssignedOfficer() != null) {
            User previousOfficer = issue.getAssignedOfficer();
            issue.setAssignedOfficer(null);
            issue.setStatus(Issue.IssueStatus.OPEN);
            
            Issue savedIssue = issueRepository.save(issue);
            
            logger.info("Issue #{} unassigned from officer #{}", issueId, previousOfficer.getId());
            return savedIssue;
        }
        
        return issue;
    }
    
    /**
     * Reassign issue to a different officer
     */
    @Transactional
    public Issue reassignIssue(Long issueId, Long newOfficerId) {
        Issue issue = unassignIssue(issueId);
        return assignToOfficer(issueId, newOfficerId);
    }
    
    /**
     * Get workload statistics for an officer
     */
    public WorkloadStats getOfficerWorkloadStats(Long officerId) {
        int assigned = issueRepository.countByAssignedOfficerIdAndStatus(
            officerId, Issue.IssueStatus.ASSIGNED);
        int inProgress = issueRepository.countByAssignedOfficerIdAndStatus(
            officerId, Issue.IssueStatus.IN_PROGRESS);
        int resolved = issueRepository.countByAssignedOfficerIdAndStatus(
            officerId, Issue.IssueStatus.RESOLVED);
        
        return new WorkloadStats(assigned, inProgress, resolved, assigned + inProgress);
    }
    
    /**
     * Send notification to officer about new assignment
     */
    private void notifyOfficerOfAssignment(User officer, Issue issue) {
        try {
            String message = String.format(
                "You have been assigned issue #%d (%s). Location: %s",
                issue.getId(),
                issue.getCategory() != null ? issue.getCategory().getName() : "Uncategorized",
                issue.getAddress() != null ? issue.getAddress() : "Not specified"
            );
            
            notificationService.createNotification(
                officer,
                Notification.NotificationType.ISSUE_ASSIGNMENT,
                "New Issue Assignment",
                message,
                issue.getId()
            );
        } catch (Exception e) {
            logger.error("Failed to notify officer of assignment", e);
        }
    }
    
    /**
     * Workload statistics DTO
     */
    public record WorkloadStats(
        int assigned,
        int inProgress,
        int resolved,
        int totalActive
    ) {}
}
