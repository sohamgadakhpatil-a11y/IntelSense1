package com.aisentiment.repository;

import com.aisentiment.entity.AuditLog;
import com.aisentiment.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {

    List<AuditLog> findByUser(User user);

}