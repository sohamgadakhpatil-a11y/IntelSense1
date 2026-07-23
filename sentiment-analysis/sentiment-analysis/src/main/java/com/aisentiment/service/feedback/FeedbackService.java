package com.aisentiment.service.feedback;

import com.aisentiment.dto.request.FeedbackRequest;
import com.aisentiment.dto.response.FeedbackResponse;

import java.util.List;

public interface FeedbackService {

    FeedbackResponse submitFeedback(
            FeedbackRequest request,
            String email
    );

    List<FeedbackResponse> getMyFeedback(String email);

    FeedbackResponse getFeedbackById(Long id);

    List<FeedbackResponse> getAllFeedback();

    void deleteFeedback(Long id);

}