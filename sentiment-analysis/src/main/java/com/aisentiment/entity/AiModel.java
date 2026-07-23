package com.aisentiment.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "ai_models")
public class AiModel extends BaseEntity {

    @Column(nullable = false, unique = true)
    private String modelName;

    @Column(nullable = false)
    private String version;

    @Column(nullable = false)
    private Double accuracy;

    @Column(nullable = false)
    private Double precisionScore;

    @Column(nullable = false)
    private Double recallScore;

    @Column(nullable = false)
    private Double f1Score;

    @Column(nullable = false)
    private String modelPath;

    @Column(nullable = false)
    private boolean active;

    public AiModel() {
    }

    public String getModelName() {
        return modelName;
    }

    public void setModelName(String modelName) {
        this.modelName = modelName;
    }

    public String getVersion() {
        return version;
    }

    public void setVersion(String version) {
        this.version = version;
    }

    public Double getAccuracy() {
        return accuracy;
    }

    public void setAccuracy(Double accuracy) {
        this.accuracy = accuracy;
    }

    public Double getPrecisionScore() {
        return precisionScore;
    }

    public void setPrecisionScore(Double precisionScore) {
        this.precisionScore = precisionScore;
    }

    public Double getRecallScore() {
        return recallScore;
    }

    public void setRecallScore(Double recallScore) {
        this.recallScore = recallScore;
    }

    public Double getF1Score() {
        return f1Score;
    }

    public void setF1Score(Double f1Score) {
        this.f1Score = f1Score;
    }

    public String getModelPath() {
        return modelPath;
    }

    public void setModelPath(String modelPath) {
        this.modelPath = modelPath;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }
}