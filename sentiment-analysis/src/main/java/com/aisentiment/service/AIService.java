package com.aisentiment.service;

import com.aisentiment.dto.request.PredictionRequest;
import com.aisentiment.dto.response.PredictionResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class AIService {

    @Value("${python.api.url:http://localhost:8000/api}")
    private String pythonApiUrl;

    @Autowired
    private RestTemplate restTemplate;

    public PredictionResponse predict(String text) {
        PredictionRequest request = new PredictionRequest(text);
        return restTemplate.postForObject(
                pythonApiUrl + "/predict",
                request,
                PredictionResponse.class
        );
    }
}