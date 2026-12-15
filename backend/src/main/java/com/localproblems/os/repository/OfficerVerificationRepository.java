package com.localproblems.os.repository;

import com.localproblems.os.entity.OfficerVerification;
import com.localproblems.os.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface OfficerVerificationRepository extends JpaRepository<OfficerVerification, Long> {
    
    /**
     * Find verification by user
     */
    Optional<OfficerVerification> findByUser(User user);
    
    /**
     * Find verification by user ID
     */
    Optional<OfficerVerification> findByUserId(Long userId);
    
    /**
     * Find verification by government ID
     */
    Optional<OfficerVerification> findByGovernmentId(String governmentId);
    
    /**
     * Find all verifications by status
     */
    List<OfficerVerification> findByVerificationStatus(OfficerVerification.VerificationStatus status);
    
    /**
     * Find all pending verifications
     */
    @Query("SELECT ov FROM OfficerVerification ov WHERE ov.verificationStatus IN ('PENDING', 'DOCUMENTS_SUBMITTED', 'UNDER_REVIEW')")
    List<OfficerVerification> findAllPendingVerifications();
    
    /**
     * Find all active verified officers
     */
    @Query("SELECT ov FROM OfficerVerification ov WHERE ov.isActive = true AND ov.verificationStatus = 'APPROVED'")
    List<OfficerVerification> findAllActiveOfficers();
    
    /**
     * Find verifications by department
     */
    @Query("SELECT ov FROM OfficerVerification ov WHERE ov.department.id = :departmentId")
    List<OfficerVerification> findByDepartmentId(@Param("departmentId") Long departmentId);
    
    /**
     * Check if government ID already exists
     */
    boolean existsByGovernmentId(String governmentId);
    
    /**
     * Check if user already has verification record
     */
    boolean existsByUserId(Long userId);
    
    /**
     * Count pending verifications
     */
    @Query("SELECT COUNT(ov) FROM OfficerVerification ov WHERE ov.verificationStatus IN ('PENDING', 'DOCUMENTS_SUBMITTED', 'UNDER_REVIEW')")
    long countPendingVerifications();
}
