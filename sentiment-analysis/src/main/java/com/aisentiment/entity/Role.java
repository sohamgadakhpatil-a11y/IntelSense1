package com.aisentiment.entity;

import com.aisentiment.constants.RoleType;
import jakarta.persistence.*;

@Entity
@Table(name = "roles")
public class Role extends BaseEntity {

    @Enumerated(EnumType.STRING)
    @Column(name = "role_name", nullable = false, unique = true)
    private RoleType roleName;

    @Column(nullable = false, length = 200)
    private String description;

    public Role() {
    }

    public Role(RoleType roleName, String description) {
        this.roleName = roleName;
        this.description = description;
    }

    public RoleType getRoleName() {
        return roleName;
    }

    public void setRoleName(RoleType roleName) {
        this.roleName = roleName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}