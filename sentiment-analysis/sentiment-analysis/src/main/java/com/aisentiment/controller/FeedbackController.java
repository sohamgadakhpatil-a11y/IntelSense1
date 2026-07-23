package com.aisentiment.controller;

import com.aisentiment.dto.request.FeedbackRequest;
import com.aisentiment.dto.response.FeedbackResponse;
import com.aisentiment.service.feedback.FeedbackService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {

    private final FeedbackService feedbackService;

    public FeedbackController(FeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    @PostMapping
    public FeedbackResponse submitFeedback(
            @Valid @RequestBody FeedbackRequest request,
            Authentication authentication) {

        return feedbackService.submitFeedback(
                request,
                authentication.getName()
        );
    }

    @GetMapping("/me")
    public List<FeedbackResponse> getMyFeedback(
            Authentication authentication) {

        return feedbackService.getMyFeedback(
                authentication.getName()
        );
    }

    @GetMapping("/{id}")
    public FeedbackResponse getFeedbackById(
            @PathVariable Long id) {

        return feedbackService.getFeedbackById(id);
    }

    @GetMapping
    public List<FeedbackResponse> getAllFeedback() {

        return feedbackService.getAllFeedback();
    }

    @DeleteMapping("/{id}")
    public String deleteFeedback(
            @PathVariable Long id) {

        feedbackService.deleteFeedback(id);

        return "Feedback deleted successfully.";

    }

}