package com.aisentiment.ai.impl;

import com.aisentiment.ai.client.PythonApiClient;
import com.aisentiment.ai.dto.PredictionResponse;
import com.aisentiment.ai.service.AiPredictionService;
import org.springframework.stereotype.Service;

@Service
public class AiPredictionServiceImpl
        implements AiPredictionService {

    private final PythonApiClient pythonApiClient;

    public AiPredictionServiceImpl(
            PythonApiClient pythonApiClient) {

        this.pythonApiClient = pythonApiClient;
    }

    @Override
    public PredictionResponse predictSentiment(
            String feedbackText) {

        return pythonApiClient.predict(feedbackText);

    }

}