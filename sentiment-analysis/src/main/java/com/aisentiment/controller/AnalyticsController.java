package com.aisentiment.controller;

import com.aisentiment.dto.response.AnalyticsResponse;
import com.aisentiment.service.analytics.AnalyticsService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/analytics")
@CrossOrigin("*")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping
    public AnalyticsResponse getAnalytics() {
        long positive = analyticsService.getPositiveCount();
        long negative = analyticsService.getNegativeCount();
        long neutral = analyticsService.getNeutralCount();
        long total = positive + negative + neutral;

        double positiveRatio = total > 0 ? positive * 100.0 / total : 0.0;
        double negativeRatio = total > 0 ? negative * 100.0 / total : 0.0;
        double neutralRatio = total > 0 ? neutral * 100.0 / total : 0.0;

        AnalyticsResponse response = new AnalyticsResponse();
        response.setPositiveCount(positive);
        response.setNegativeCount(negative);
        response.setNeutralCount(neutral);
        response.setTotalPredictions(total);
        response.setPositiveRatio(positiveRatio);
        response.setNegativeRatio(negativeRatio);
        response.setNeutralRatio(neutralRatio);

        return response;
    }
}
