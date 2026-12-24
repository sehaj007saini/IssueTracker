package com.localproblems.os.controller;

import com.localproblems.os.entity.Issue;
import com.localproblems.os.service.IssueAssignmentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Controller for issue assignment operations
 */
@RestController
@RequestMapping("/api/issues/assignment")
@Tag(name = "Issue Assignment", description = "Issue assignment and workload management endpoints")
@SecurityRequirement(name = "bearerAuth")
public class IssueAssignmentController {
    
    private final IssueAssignmentService assignmentService;
    
    public IssueAssignmentController(IssueAssignmentService assignmentService) {
        this.assignmentService = assignmentService;
    }
    
    /**
     * Assign issue to a specific officer
     */
    @PostMapping("/{issueId}/assign/{officerId}")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    @Operation(summary = "Assign issue to officer", 
               description = "Manually assign an issue to a specific officer")
    public ResponseEntity<Issue> assignToOfficer(
            @PathVariable Long issueId,
            @PathVariable Long officerId) {
        Issue issue = assignmentService.assignToOfficer(issueId, officerId);
        return ResponseEntity.ok(issue);
    }
    
    /**
     * Auto-assign issue based on workload and department
     */
    @PostMapping("/{issueId}/auto-assign")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    @Operation(summary = "Auto-assign issue", 
               description = "Automatically assign issue to best available officer")
    public ResponseEntity<Issue> autoAssignIssue(@PathVariable Long issueId) {
        Issue issue = assignmentService.autoAssignIssue(issueId);
        return ResponseEntity.ok(issue);
    }
    
    /**
     * Unassign issue from officer
     */
    @PostMapping("/{issueId}/unassign")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    @Operation(summary = "Unassign issue", 
               description = "Remove officer assignment from an issue")
    public ResponseEntity<Issue> unassignIssue(@PathVariable Long issueId) {
        Issue issue = assignmentService.unassignIssue(issueId);
        return ResponseEntity.ok(issue);
    }
    
    /**
     * Reassign issue to different officer
     */
    @PostMapping("/{issueId}/reassign/{newOfficerId}")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    @Operation(summary = "Reassign issue", 
               description = "Reassign issue from current officer to a new officer")
    public ResponseEntity<Issue> reassignIssue(
            @PathVariable Long issueId,
            @PathVariable Long newOfficerId) {
        Issue issue = assignmentService.reassignIssue(issueId, newOfficerId);
        return ResponseEntity.ok(issue);
    }
    
    /**
     * Get officer workload statistics
     */
    @GetMapping("/workload/{officerId}")
    @PreAuthorize("hasAnyRole('OFFICER', 'ADMIN')")
    @Operation(summary = "Get officer workload", 
               description = "Get workload statistics for an officer")
    public ResponseEntity<IssueAssignmentService.WorkloadStats> getWorkload(
            @PathVariable Long officerId) {
        IssueAssignmentService.WorkloadStats stats = 
            assignmentService.getOfficerWorkloadStats(officerId);
        return ResponseEntity.ok(stats);
    }
}
