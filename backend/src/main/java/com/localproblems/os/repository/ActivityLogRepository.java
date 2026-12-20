package com.localproblems.os.repository;

import com.localproblems.os.entity.ActivityLog;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ActivityLogRepository extends JpaRepository<ActivityLog, Long> {
    
    /**
     * Find logs by user ID
     */
    Page<ActivityLog> findByUserId(Long userId, Pageable pageable);
    
    /**
     * Find logs by anonymous ID
     */
    Page<ActivityLog> findByAnonymousId(String anonymousId, Pageable pageable);
    
    /**
     * Find logs by action type
     */
    Page<ActivityLog> findByAction(String action, Pageable pageable);
    
    /**
     * Find logs by severity
     */
    Page<ActivityLog> findBySeverity(ActivityLog.Severity severity, Pageable pageable);
    
    /**
     * Find logs within time range
     */
    @Query("SELECT al FROM ActivityLog al WHERE al.createdAt BETWEEN :startDate AND :endDate")
    Page<ActivityLog> findByDateRange(@Param("startDate") LocalDateTime startDate, 
                                      @Param("endDate") LocalDateTime endDate, 
                                      Pageable pageable);
    
    /**
     * Find suspicious activity (warnings and errors)
     */
    @Query("SELECT al FROM ActivityLog al WHERE al.severity IN ('WARNING', 'ERROR', 'CRITICAL') ORDER BY al.createdAt DESC")
    List<ActivityLog> findSuspiciousActivity(Pageable pageable);
    
    /**
     * Count actions by user in time window
     */
    @Query("SELECT COUNT(al) FROM ActivityLog al WHERE al.userId = :userId AND al.action = :action AND al.createdAt > :since")
    long countUserActionsSince(@Param("userId") Long userId, 
                               @Param("action") String action, 
                               @Param("since") LocalDateTime since);
}
