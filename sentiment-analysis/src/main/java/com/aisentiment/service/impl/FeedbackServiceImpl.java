package com.aisentiment.service.impl;

import com.aisentiment.dto.request.FeedbackRequest;
import com.aisentiment.dto.response.FeedbackResponse;
import com.aisentiment.entity.Feedback;
import com.aisentiment.entity.User;
import com.aisentiment.repository.FeedbackRepository;
import com.aisentiment.repository.UserRepository;
import com.aisentiment.service.feedback.FeedbackService;
import org.springframework.stereotype.Service;
import com.aisentiment.ai.dto.PredictionResponse;
import com.aisentiment.ai.service.AiPredictionService;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FeedbackServiceImpl implements FeedbackService {

    private final FeedbackRepository feedbackRepository;
    private final UserRepository userRepository;
    private final AiPredictionService aiPredictionService;
    public FeedbackServiceImpl(
            FeedbackRepository feedbackRepository,
            UserRepository userRepository,
            AiPredictionService aiPredictionService) {

        this.feedbackRepository = feedbackRepository;
        this.userRepository = userRepository;
        this.aiPredictionService = aiPredictionService;
    }
    @Override
    public FeedbackResponse submitFeedback(
            FeedbackRequest request,
            String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Feedback feedback = new Feedback();

        feedback.setFeedbackText(request.getFeedbackText());
        feedback.setRating(request.getRating());
        feedback.setLanguage(request.getLanguage());
        feedback.setSource(request.getSource());

        /*
            AI Prediction

            We will integrate Python API later.

            For now:
        */

        PredictionResponse prediction =
                aiPredictionService.predictSentiment(
                        request.getFeedbackText()
                );

        feedback.setPredictedSentiment(
                prediction.getSentiment()
        );

        feedback.setConfidenceScore(
                prediction.getConfidence()
        );

        feedback.setUser(user);

        Feedback saved =
                feedbackRepository.save(feedback);

        return convert(saved);
    }
    @Override
    public List<FeedbackResponse> getMyFeedback(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return feedbackRepository.findByUser(user)

                .stream()

                .map(this::convert)

                .collect(Collectors.toList());

    }
    @Override
    public FeedbackResponse getFeedbackById(Long id) {

        Feedback feedback =
                feedbackRepository.findById(id)

                        .orElseThrow(() ->
                                new RuntimeException("Feedback not found"));

        return convert(feedback);

    }
    @Override
    public List<FeedbackResponse> getAllFeedback() {

        return feedbackRepository.findAll()

                .stream()

                .map(this::convert)

                .collect(Collectors.toList());

    }
    @Override
    public void deleteFeedback(Long id) {

        feedbackRepository.deleteById(id);

    }
    private FeedbackResponse convert(Feedback feedback) {

        FeedbackResponse response =
                new FeedbackResponse();

        response.setId(feedback.getId());

        response.setFeedbackText(
                feedback.getFeedbackText());

        response.setRating(
                feedback.getRating());

        response.setPredictedSentiment(
                feedback.getPredictedSentiment());

        response.setConfidenceScore(
                feedback.getConfidenceScore());

        response.setLanguage(
                feedback.getLanguage());

        response.setSource(
                feedback.getSource());

        response.setSubmittedBy(
                feedback.getUser().getFullName());

        response.setCreatedAt(
                feedback.getCreatedAt() != null
                        ? feedback.getCreatedAt().toString()
                        : null);

        return response;

    }

}