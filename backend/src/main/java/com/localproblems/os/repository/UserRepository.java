package com.localproblems.os.repository;

import com.localproblems.os.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    Optional<User> findByEmail(String email);
    
    Optional<User> findByPhone(String phone);
    
    boolean existsByEmail(String email);
    
    boolean existsByPhone(String phone);
    
    Optional<User> findByIdAndRole(Long id, User.UserRole role);
    
    long countByRole(User.UserRole role);
    
    java.util.List<User> findByRole(User.UserRole role);
}
