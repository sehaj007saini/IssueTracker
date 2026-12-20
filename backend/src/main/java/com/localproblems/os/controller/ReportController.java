package com.localproblems.os.controller;

import com.localproblems.os.service.ReportService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * Data Export and Reports Controller
 * Generate various reports for analytics and compliance
 */
@RestController
@RequestMapping("/api/reports")
@Tag(name = "Reports", description = "Data export and analytics reports")
public class ReportController {
    
    @Autowired
    private ReportService reportService;
    
    /**
     * Get system-wide analytics
     */
    @GetMapping("/analytics")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    @Operation(summary = "Get system analytics", description = "Comprehensive system statistics and metrics")
    public ResponseEntity<Map<String, Object>> getSystemAnalytics() {
        Map<String, Object> analytics = reportService.getSystemAnalytics();
        return ResponseEntity.ok(analytics);
    }
    
    /**
     * Get issue statistics by category
     */
    @GetMapping("/issues/by-category")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    @Operation(summary = "Issues by category", description = "Breakdown of issues by category")
    public ResponseEntity<Map<String, Object>> getIssuesByCategory() {
        Map<String, Object> report = reportService.getIssuesByCategory();
        return ResponseEntity.ok(report);
    }
    
    /**
     * Get issue resolution statistics
     */
    @GetMapping("/issues/resolution-stats")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    @Operation(summary = "Resolution statistics", description = "Issue resolution time and status breakdown")
    public ResponseEntity<Map<String, Object>> getResolutionStats() {
        Map<String, Object> stats = reportService.getResolutionStats();
        return ResponseEntity.ok(stats);
    }
    
    /**
     * Get issues by time period
     */
    @GetMapping("/issues/by-period")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    @Operation(summary = "Issues by time period", description = "Issue trends over time")
    public ResponseEntity<Map<String, Object>> getIssuesByPeriod(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate,
            @RequestParam(defaultValue = "day") String groupBy) {
        
        Map<String, Object> report = reportService.getIssuesByPeriod(startDate, endDate, groupBy);
        return ResponseEntity.ok(report);
    }
    
    /**
     * Export issues to CSV
     */
    @GetMapping("/export/issues/csv")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    @Operation(summary = "Export issues as CSV", description = "Download all issues in CSV format")
    public ResponseEntity<byte[]> exportIssuesToCSV(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String category) {
        
        byte[] csvData = reportService.exportIssuesToCSV(status, category);
        
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=issues_report.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csvData);
    }
    
    /**
     * Export activity logs to CSV (Admin only)
     */
    @GetMapping("/export/activity-logs/csv")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Export activity logs", description = "Download activity logs for audit (Admin only)")
    public ResponseEntity<byte[]> exportActivityLogsToCSV(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate) {
        
        byte[] csvData = reportService.exportActivityLogsToCSV(startDate, endDate);
        
        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=activity_logs.csv")
                .contentType(MediaType.parseMediaType("text/csv"))
                .body(csvData);
    }
    
    /**
     * Get user engagement metrics
     */
    @GetMapping("/engagement")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "User engagement metrics", description = "User activity and engagement statistics (Admin only)")
    public ResponseEntity<Map<String, Object>> getUserEngagement() {
        Map<String, Object> metrics = reportService.getUserEngagementMetrics();
        return ResponseEntity.ok(metrics);
    }
    
    /**
     * Get department performance report
     */
    @GetMapping("/departments/performance")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    @Operation(summary = "Department performance", description = "Resolution metrics by department")
    public ResponseEntity<Map<String, Object>> getDepartmentPerformance() {
        Map<String, Object> report = reportService.getDepartmentPerformance();
        return ResponseEntity.ok(report);
    }
    
    /**
     * Get geographic heatmap data
     */
    @GetMapping("/geographic/heatmap")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    @Operation(summary = "Geographic heatmap", description = "Issue density by geographic location")
    public ResponseEntity<Map<String, Object>> getGeographicHeatmap() {
        Map<String, Object> heatmap = reportService.getGeographicHeatmap();
        return ResponseEntity.ok(heatmap);
    }
}
