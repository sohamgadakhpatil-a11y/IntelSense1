package com.aisentiment.repository;

import com.aisentiment.entity.AiModel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ModelRepository extends JpaRepository<AiModel, Long> {

}