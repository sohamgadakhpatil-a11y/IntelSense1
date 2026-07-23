package com.aisentiment.repository;

import com.aisentiment.entity.Feedback;
import com.aisentiment.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FeedbackRepository extends JpaRepository<Feedback, Long> {

    List<Feedback> findByUser(User user);

    List<Feedback> findByPredictedSentiment(String predictedSentiment);

    List<Feedback> findByRating(Integer rating);

    long countByPredictedSentiment(String predictedSentiment);

    long countByUser(User user);

}