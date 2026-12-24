package com.localproblems.os.controller;

import com.localproblems.os.service.PerformanceMetricsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * Controller for performance metrics and KPIs
 */
@RestController
@RequestMapping("/api/performance")
@Tag(name = "Performance Metrics", description = "System and officer performance metrics endpoints")
@SecurityRequirement(name = "bearerAuth")
public class PerformanceController {
    
    private final PerformanceMetricsService metricsService;
    
    public PerformanceController(PerformanceMetricsService metricsService) {
        this.metricsService = metricsService;
    }
    
    /**
     * Get system-wide performance metrics
     */
    @GetMapping("/system")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    @Operation(summary = "Get system metrics", 
               description = "Get comprehensive system performance metrics and KPIs")
    public ResponseEntity<PerformanceMetricsService.SystemMetrics> getSystemMetrics() {
        PerformanceMetricsService.SystemMetrics metrics = metricsService.getSystemMetrics();
        return ResponseEntity.ok(metrics);
    }
    
    /**
     * Get officer performance metrics
     */
    @GetMapping("/officer/{officerId}")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    @Operation(summary = "Get officer performance", 
               description = "Get performance metrics for a specific officer")
    public ResponseEntity<PerformanceMetricsService.OfficerPerformance> getOfficerPerformance(
            @PathVariable Long officerId) {
        PerformanceMetricsService.OfficerPerformance performance = 
            metricsService.getOfficerPerformance(officerId);
        return ResponseEntity.ok(performance);
    }
    
    /**
     * Get trending issues
     */
    @GetMapping("/trending")
    @Operation(summary = "Get trending issues", 
               description = "Get trending issues based on community support and urgency")
    public ResponseEntity<List<PerformanceMetricsService.TrendingIssue>> getTrendingIssues(
            @RequestParam(defaultValue = "10") int limit) {
        List<PerformanceMetricsService.TrendingIssue> trending = 
            metricsService.getTrendingIssues(limit);
        return ResponseEntity.ok(trending);
    }
}
