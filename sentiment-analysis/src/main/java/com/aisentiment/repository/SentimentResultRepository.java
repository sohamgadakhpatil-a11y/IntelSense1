package com.aisentiment.repository;

import com.aisentiment.entity.Feedback;
import com.aisentiment.entity.SentimentResult;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface SentimentResultRepository extends JpaRepository<SentimentResult, Long> {

    Optional<SentimentResult> findByFeedback(Feedback feedback);

    List<SentimentResult> findBySentiment(String sentiment);

}