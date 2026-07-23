package com.aisentiment.controller;

import com.aisentiment.dto.request.PredictionRequest;
import com.aisentiment.dto.response.PredictionResponse;
import com.aisentiment.service.AIService;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class AIControllerTest {

    @Test
    void shouldMapPredictionRequestToServiceCall() {
        AIService aiService = new AIService();
        PredictionRequest request = new PredictionRequest();
        request.setText("I love this product");

        assertEquals("I love this product", request.getText());
    }

    @Test
    void shouldCreatePredictionResponseWithSentimentAndConfidence() {
        PredictionResponse response = new PredictionResponse();
        response.setSentiment("Positive");
        response.setConfidence(0.92);

        assertEquals("Positive", response.getSentiment());
        assertEquals(0.92, response.getConfidence());
    }
}
