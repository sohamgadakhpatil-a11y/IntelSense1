package com.aisentiment.service;

import com.aisentiment.dto.request.PredictionRequest;
import com.aisentiment.dto.response.PredictionResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class AIService {

    private static final String FASTAPI_URL =
            "http://localhost:8000/api/predict";

    @Autowired
    private RestTemplate restTemplate;

    public PredictionResponse predict(String text) {

        PredictionRequest request =
                new PredictionRequest(text);

        return restTemplate.postForObject(
                FASTAPI_URL,
                request,
                PredictionResponse.class
        );

    }

}