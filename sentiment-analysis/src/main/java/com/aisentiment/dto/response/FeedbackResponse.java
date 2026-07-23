package com.aisentiment.dto.response;

public class FeedbackResponse {

    private Long id;

    private String feedbackText;

    private Integer rating;

    private String predictedSentiment;

    private Double confidenceScore;

    private String language;

    private String source;

    private String submittedBy;

    private String createdAt;

    public FeedbackResponse() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getFeedbackText() {
        return feedbackText;
    }

    public void setFeedbackText(String feedbackText) {
        this.feedbackText = feedbackText;
    }

    public Integer getRating() {
        return rating;
    }

    public void setRating(Integer rating) {
        this.rating = rating;
    }

    public String getPredictedSentiment() {
        return predictedSentiment;
    }

    public void setPredictedSentiment(String predictedSentiment) {
        this.predictedSentiment = predictedSentiment;
    }

    public Double getConfidenceScore() {
        return confidenceScore;
    }

    public void setConfidenceScore(Double confidenceScore) {
        this.confidenceScore = confidenceScore;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }

    public String getSource() {
        return source;
    }

    public void setSource(String source) {
        this.source = source;
    }

    public String getSubmittedBy() {
        return submittedBy;
    }

    public void setSubmittedBy(String submittedBy) {
        this.submittedBy = submittedBy;
    }
}