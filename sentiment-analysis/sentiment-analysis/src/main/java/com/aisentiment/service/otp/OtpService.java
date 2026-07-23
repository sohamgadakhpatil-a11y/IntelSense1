package com.aisentiment.service.otp;

public interface OtpService {

    String generateOtp();

    void createOtp(String email);

    boolean verifyOtp(
            String email,
            String otp
    );

    void resendOtp(String email);

}