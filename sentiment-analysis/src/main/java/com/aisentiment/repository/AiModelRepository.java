package com.aisentiment.repository;

import com.aisentiment.entity.AiModel;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AiModelRepository extends JpaRepository<AiModel, Long> {

    Optional<AiModel> findByModelName(String modelName);

    Optional<AiModel> findByActiveTrue();

}