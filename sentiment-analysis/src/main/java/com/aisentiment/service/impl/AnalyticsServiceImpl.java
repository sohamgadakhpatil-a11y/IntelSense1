package com.aisentiment.service.impl;

import com.aisentiment.dto.response.SentimentResponse;
import com.aisentiment.repository.FeedbackRepository;
import com.aisentiment.service.analytics.AnalyticsService;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class AnalyticsServiceImpl implements AnalyticsService {

    private final FeedbackRepository feedbackRepository;

    public AnalyticsServiceImpl(FeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    @Override
    public List<SentimentResponse> getAnalytics() {
        long positive = getPositiveCount();
        long negative = getNegativeCount();
        long neutral = getNeutralCount();
        long total = positive + negative + neutral;

        List<SentimentResponse> analytics = new ArrayList<>();

        analytics.add(createSentimentResponse("Positive", positive, total));
        analytics.add(createSentimentResponse("Negative", negative, total));
        analytics.add(createSentimentResponse("Neutral", neutral, total));

        return analytics;
    }

    @Override
    public long getPositiveCount() {
        return feedbackRepository.countByPredictedSentiment("Positive");
    }

    @Override
    public long getNegativeCount() {
        return feedbackRepository.countByPredictedSentiment("Negative");
    }

    @Override
    public long getNeutralCount() {
        return feedbackRepository.countByPredictedSentiment("Neutral");
    }

    private SentimentResponse createSentimentResponse(String sentiment, long count, long total) {
        SentimentResponse response = new SentimentResponse();
        response.setSentiment(sentiment);
        response.setConfidence((double) count);
        response.setPositiveScore(total > 0 ? (double) count / total * 100 : 0.0);
        response.setNegativeScore(total > 0 ? (double) count / total * 100 : 0.0);
        response.setNeutralScore(total > 0 ? (double) count / total * 100 : 0.0);
        return response;
    }
}
