package com.localproblems.os.service;

import com.localproblems.os.entity.Issue;
import com.localproblems.os.repository.IssueRepository;
import com.localproblems.os.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

/**
 * Service for calculating performance metrics and KPIs
 */
@Service
public class PerformanceMetricsService {
    
    private final IssueRepository issueRepository;
    private final UserRepository userRepository;
    
    public PerformanceMetricsService(IssueRepository issueRepository, 
                                    UserRepository userRepository) {
        this.issueRepository = issueRepository;
        this.userRepository = userRepository;
    }
    
    /**
     * Get comprehensive system metrics
     */
    public SystemMetrics getSystemMetrics() {
        List<Issue> allIssues = issueRepository.findAll();
        
        return new SystemMetrics(
            allIssues.size(),
            calculateAverageResolutionTime(allIssues),
            calculateResolutionRate(allIssues),
            calculateAverageResponseTime(allIssues),
            getCriticalIssuesCount(allIssues),
            getIssuesByStatus(allIssues),
            getIssuesBySeverity(allIssues),
            getTopCategories(allIssues, 5)
        );
    }
    
    /**
     * Get officer performance metrics
     */
    public OfficerPerformance getOfficerPerformance(Long officerId) {
        List<Issue> officerIssues = issueRepository.findByAssignedOfficer_Id(officerId);
        
        int resolved = (int) officerIssues.stream()
            .filter(i -> i.getStatus() == Issue.IssueStatus.RESOLVED)
            .count();
        
        int active = (int) officerIssues.stream()
            .filter(i -> i.getStatus() == Issue.IssueStatus.ASSIGNED || 
                        i.getStatus() == Issue.IssueStatus.IN_PROGRESS)
            .count();
        
        double avgResolutionHours = officerIssues.stream()
            .filter(i -> i.getStatus() == Issue.IssueStatus.RESOLVED)
            .mapToLong(this::calculateIssueResolutionHours)
            .average()
            .orElse(0.0);
        
        return new OfficerPerformance(
            officerId,
            officerIssues.size(),
            resolved,
            active,
            avgResolutionHours,
            calculateResolutionRate(officerIssues)
        );
    }
    
    /**
     * Get trending issues (high support, recent, unresolved)
     */
    public List<TrendingIssue> getTrendingIssues(int limit) {
        List<Issue> openIssues = issueRepository.findByStatus(Issue.IssueStatus.OPEN);
        
        return openIssues.stream()
            .map(issue -> new TrendingIssue(
                issue.getId(),
                issue.getCategory() != null ? issue.getCategory().getName() : "Uncategorized",
                issue.getSupportCount() != null ? issue.getSupportCount() : 0,
                issue.getSeverity(),
                ChronoUnit.HOURS.between(issue.getCreatedAt(), LocalDateTime.now())
            ))
            .sorted((a, b) -> Integer.compare(b.supportCount(), a.supportCount()))
            .limit(limit)
            .collect(Collectors.toList());
    }
    
    /**
     * Calculate average resolution time in hours
     */
    private double calculateAverageResolutionTime(List<Issue> issues) {
        return issues.stream()
            .filter(i -> i.getStatus() == Issue.IssueStatus.RESOLVED)
            .mapToLong(this::calculateIssueResolutionHours)
            .average()
            .orElse(0.0);
    }
    
    /**
     * Calculate resolution time for a single issue
     */
    private long calculateIssueResolutionHours(Issue issue) {
        if (issue.getStatus() == Issue.IssueStatus.RESOLVED && 
            issue.getUpdatedAt() != null) {
            return ChronoUnit.HOURS.between(issue.getCreatedAt(), issue.getUpdatedAt());
        }
        return 0;
    }
    
    /**
     * Calculate resolution rate (percentage of resolved issues)
     */
    private double calculateResolutionRate(List<Issue> issues) {
        if (issues.isEmpty()) return 0.0;
        
        long resolved = issues.stream()
            .filter(i -> i.getStatus() == Issue.IssueStatus.RESOLVED)
            .count();
        
        return (resolved * 100.0) / issues.size();
    }
    
    /**
     * Calculate average response time (time until assigned)
     */
    private double calculateAverageResponseTime(List<Issue> issues) {
        return issues.stream()
            .filter(i -> i.getAssignedOfficer() != null)
            .mapToLong(i -> ChronoUnit.HOURS.between(i.getCreatedAt(), 
                                                     i.getUpdatedAt() != null ? i.getUpdatedAt() : LocalDateTime.now()))
            .average()
            .orElse(0.0);
    }
    
    /**
     * Get count of critical issues
     */
    private int getCriticalIssuesCount(List<Issue> issues) {
        return (int) issues.stream()
            .filter(i -> i.getSeverity() == Issue.Severity.CRITICAL)
            .filter(i -> i.getStatus() != Issue.IssueStatus.RESOLVED)
            .count();
    }
    
    /**
     * Group issues by status
     */
    private Map<String, Long> getIssuesByStatus(List<Issue> issues) {
        return issues.stream()
            .collect(Collectors.groupingBy(
                i -> i.getStatus().name(),
                Collectors.counting()
            ));
    }
    
    /**
     * Group issues by severity
     */
    private Map<String, Long> getIssuesBySeverity(List<Issue> issues) {
        return issues.stream()
            .collect(Collectors.groupingBy(
                i -> i.getSeverity().name(),
                Collectors.counting()
            ));
    }
    
    /**
     * Get top N categories by issue count
     */
    private List<CategoryCount> getTopCategories(List<Issue> issues, int limit) {
        Map<String, Long> categoryCounts = issues.stream()
            .filter(i -> i.getCategory() != null)
            .collect(Collectors.groupingBy(
                i -> i.getCategory().getName(),
                Collectors.counting()
            ));
        
        return categoryCounts.entrySet().stream()
            .map(e -> new CategoryCount(e.getKey(), e.getValue().intValue()))
            .sorted((a, b) -> Integer.compare(b.count(), a.count()))
            .limit(limit)
            .collect(Collectors.toList());
    }
    
    // DTOs
    public record SystemMetrics(
        int totalIssues,
        double avgResolutionTimeHours,
        double resolutionRate,
        double avgResponseTimeHours,
        int criticalIssuesCount,
        Map<String, Long> issuesByStatus,
        Map<String, Long> issuesBySeverity,
        List<CategoryCount> topCategories
    ) {}
    
    public record OfficerPerformance(
        Long officerId,
        int totalAssigned,
        int resolved,
        int active,
        double avgResolutionHours,
        double resolutionRate
    ) {}
    
    public record TrendingIssue(
        Long issueId,
        String category,
        int supportCount,
        Issue.Severity severity,
        long ageInHours
    ) {}
    
    public record CategoryCount(
        String category,
        int count
    ) {}
}
