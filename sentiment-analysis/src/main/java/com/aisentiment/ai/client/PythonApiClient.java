package com.aisentiment.ai.client;

import com.aisentiment.ai.dto.PredictionRequest;
import com.aisentiment.ai.dto.PredictionResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class PythonApiClient {

    private final RestClient restClient;

    @Value("${python.api.url}")
    private String pythonApiUrl;

    public PythonApiClient(RestClient.Builder builder) {
        this.restClient = builder.build();
    }

    public PredictionResponse predict(String feedbackText) {

        PredictionRequest request =
                new PredictionRequest(feedbackText);

        try {

            PredictionResponse response =
                    restClient.post()
                            .uri(pythonApiUrl + "/predict")
                            .body(request)
                            .retrieve()
                            .body(PredictionResponse.class);

            return response;

        } catch (Exception ex) {

            PredictionResponse response =
                    new PredictionResponse();

            response.setSentiment("UNKNOWN");

            response.setConfidence(0.0);

            return response;

        }

    }

}