package com.aisentiment.service.review;

import com.aisentiment.dto.request.FeedbackRequest;
import com.aisentiment.dto.response.FeedbackResponse;

import java.util.List;

public interface FeedbackService {

    FeedbackResponse submitFeedback(FeedbackRequest request);

    List<FeedbackResponse> getAllFeedback();

    FeedbackResponse getFeedback(Long id);

    void deleteFeedback(Long id);

}