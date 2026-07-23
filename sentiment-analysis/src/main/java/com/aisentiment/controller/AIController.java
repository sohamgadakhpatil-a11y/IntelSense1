package com.aisentiment.controller;

import com.aisentiment.dto.response.PredictionResponse;
import com.aisentiment.service.AIService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin("*")
public class AIController {

    @Autowired
    private AIService aiService;

    @PostMapping("/predict")
    public PredictionResponse predict(
            @RequestBody String text
    ) {

        return aiService.predict(text);

    }

}