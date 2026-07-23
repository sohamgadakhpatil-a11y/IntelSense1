package com.aisentiment.ai.service;

import com.aisentiment.ai.dto.PredictionResponse;

public interface AiPredictionService {

    PredictionResponse predictSentiment(
            String feedbackText
    );

}