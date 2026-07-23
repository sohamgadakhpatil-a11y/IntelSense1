package com.aisentiment.service.email;

public interface EmailService {

    void sendOtpEmail(
            String to,
            String otp
    );

    void sendWelcomeEmail(
            String to,
            String fullName
    );

    void sendPasswordChangedEmail(
            String to,
            String fullName
    );

}