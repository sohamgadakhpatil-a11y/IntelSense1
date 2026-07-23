package com.aisentiment.controller;

import com.aisentiment.dto.request.PredictionRequest;
import com.aisentiment.dto.response.PredictionResponse;
import com.aisentiment.service.AIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin("*")
public class AIController {

    private final AIService aiService;

    @Autowired
    public AIController(AIService aiService) {
        this.aiService = aiService;
    }

    @PostMapping("/predict")
    public PredictionResponse predict(@RequestBody PredictionRequest request) {
        return aiService.predict(request.getText());
    }
}