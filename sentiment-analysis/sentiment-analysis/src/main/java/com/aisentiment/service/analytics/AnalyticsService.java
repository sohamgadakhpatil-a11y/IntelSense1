package com.aisentiment.service.analytics;

import com.aisentiment.dto.response.SentimentResponse;

import java.util.List;

public interface AnalyticsService {

    List<SentimentResponse> getAnalytics();

    long getPositiveCount();

    long getNegativeCount();

    long getNeutralCount();

}