package com.aisentiment.dto.response;

public class AnalyticsResponse {

    private long totalPredictions;
    private long positiveCount;
    private long negativeCount;
    private long neutralCount;
    private double positiveRatio;
    private double negativeRatio;
    private double neutralRatio;

    public AnalyticsResponse() {
    }

    public long getTotalPredictions() {
        return totalPredictions;
    }

    public void setTotalPredictions(long totalPredictions) {
        this.totalPredictions = totalPredictions;
    }

    public long getPositiveCount() {
        return positiveCount;
    }

    public void setPositiveCount(long positiveCount) {
        this.positiveCount = positiveCount;
    }

    public long getNegativeCount() {
        return negativeCount;
    }

    public void setNegativeCount(long negativeCount) {
        this.negativeCount = negativeCount;
    }

    public long getNeutralCount() {
        return neutralCount;
    }

    public void setNeutralCount(long neutralCount) {
        this.neutralCount = neutralCount;
    }

    public double getPositiveRatio() {
        return positiveRatio;
    }

    public void setPositiveRatio(double positiveRatio) {
        this.positiveRatio = positiveRatio;
    }

    public double getNegativeRatio() {
        return negativeRatio;
    }

    public void setNegativeRatio(double negativeRatio) {
        this.negativeRatio = negativeRatio;
    }

    public double getNeutralRatio() {
        return neutralRatio;
    }

    public void setNeutralRatio(double neutralRatio) {
        this.neutralRatio = neutralRatio;
    }
}
