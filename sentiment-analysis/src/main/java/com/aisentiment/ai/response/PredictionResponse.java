package com.aisentiment.ai.dto;

public class PredictionResponse {

    private String sentiment;

    private Double confidence;

    public PredictionResponse() {
    }

    public PredictionResponse(
            String sentiment,
            Double confidence) {

        this.sentiment = sentiment;
        this.confidence = confidence;
    }

    public String getSentiment() {
        return sentiment;
    }

    public void setSentiment(String sentiment) {
        this.sentiment = sentiment;
    }

    public Double getConfidence() {
        return confidence;
    }

    public void setConfidence(Double confidence) {
        this.confidence = confidence;
    }

}