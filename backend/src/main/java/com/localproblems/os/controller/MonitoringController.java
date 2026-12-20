package com.localproblems.os.controller;

import com.localproblems.os.entity.ActivityLog;
import com.localproblems.os.service.ActivityLogService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.lang.management.ManagementFactory;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Monitoring and Analytics Controller
 * Provides system health, activity logs, and security monitoring
 */
@RestController
@RequestMapping("/api/monitoring")
@Tag(name = "Monitoring", description = "System monitoring and activity logs")
public class MonitoringController {
    
    @Autowired
    private ActivityLogService activityLogService;
    
    /**
     * Get system health status
     */
    @GetMapping("/health")
    @Operation(summary = "System health check", description = "Get current system health and statistics")
    public ResponseEntity<Map<String, Object>> getHealth() {
        Runtime runtime = Runtime.getRuntime();
        
        Map<String, Object> health = new HashMap<>();
        health.put("status", "UP");
        health.put("timestamp", System.currentTimeMillis());
        
        // Memory statistics
        Map<String, Object> memory = new HashMap<>();
        memory.put("total", runtime.totalMemory());
        memory.put("free", runtime.freeMemory());
        memory.put("used", runtime.totalMemory() - runtime.freeMemory());
        memory.put("max", runtime.maxMemory());
        memory.put("usagePercentage", 
                  ((runtime.totalMemory() - runtime.freeMemory()) * 100.0) / runtime.maxMemory());
        health.put("memory", memory);
        
        // CPU statistics
        Map<String, Object> cpu = new HashMap<>();
        cpu.put("availableProcessors", runtime.availableProcessors());
        cpu.put("activeThreads", Thread.activeCount());
        health.put("cpu", cpu);
        
        return ResponseEntity.ok(health);
    }
    
    /**
     * Get own activity logs
     */
    @GetMapping("/activity/me")
    @PreAuthorize("isAuthenticated()")
    @Operation(summary = "Get own activity logs", description = "View your own activity history")
    public ResponseEntity<Page<ActivityLog>> getMyActivity(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size,
            Authentication authentication) {
        
        // Get user from authentication
        // Note: Would need to get actual user object from authentication
        // For now, returning empty page
        return ResponseEntity.ok(Page.empty());
    }
    
    /**
     * Get suspicious activities (Admin only)
     */
    @GetMapping("/suspicious")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get suspicious activities", description = "View suspicious activities for security monitoring (Admin only)")
    public ResponseEntity<List<ActivityLog>> getSuspiciousActivity(
            @RequestParam(defaultValue = "50") int limit) {
        
        List<ActivityLog> suspicious = activityLogService.getSuspiciousActivity(limit);
        return ResponseEntity.ok(suspicious);
    }
    
    /**
     * Get system statistics (Admin only)
     */
    @GetMapping("/stats")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "System statistics", description = "Get system usage statistics (Admin only)")
    public ResponseEntity<Map<String, Object>> getStats() {
        Map<String, Object> stats = new HashMap<>();
        
        long startTime = ManagementFactory.getRuntimeMXBean().getStartTime();
        stats.put("uptime", System.currentTimeMillis() - startTime);
        stats.put("serverTime", System.currentTimeMillis());
        
        // Add more statistics as needed
        
        return ResponseEntity.ok(stats);
    }
}
