package com.aisentiment.dto.response;

public class PredictionResponse {

    private String sentiment;
    private double confidence;

    public PredictionResponse() {
    }

    public String getSentiment() {
        return sentiment;
    }

    public void setSentiment(String sentiment) {
        this.sentiment = sentiment;
    }

    public double getConfidence() {
        return confidence;
    }

    public void setConfidence(double confidence) {
        this.confidence = confidence;
    }
}