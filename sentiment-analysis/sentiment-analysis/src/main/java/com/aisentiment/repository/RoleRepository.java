package com.aisentiment.repository;

import com.aisentiment.constants.RoleType;
import com.aisentiment.entity.Role;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface RoleRepository extends JpaRepository<Role, Long> {

    Optional<Role> findByRoleName(RoleType roleName);

}