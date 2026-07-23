package com.aisentiment.service.impl;

import com.aisentiment.entity.OtpVerification;
import com.aisentiment.repository.OtpVerificationRepository;
import com.aisentiment.service.email.EmailService;
import com.aisentiment.service.otp.OtpService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Random;

@Service
public class OtpServiceImpl implements OtpService {

    private final OtpVerificationRepository otpRepository;
    private final EmailService emailService;

    public OtpServiceImpl(
            OtpVerificationRepository otpRepository,
            EmailService emailService) {

        this.otpRepository = otpRepository;
        this.emailService = emailService;
    }

    @Override
    public String generateOtp() {

        Random random = new Random();

        int otp = 100000 + random.nextInt(900000);

        return String.valueOf(otp);
    }

    @Override
    public void createOtp(String email) {

        otpRepository.deleteByEmail(email);

        String otp = generateOtp();

        OtpVerification otpVerification = new OtpVerification();

        otpVerification.setEmail(email);
        otpVerification.setOtp(otp);
        otpVerification.setVerified(false);
        otpVerification.setExpiryTime(
                LocalDateTime.now().plusMinutes(10)
        );

        otpRepository.save(otpVerification);

        emailService.sendOtpEmail(email, otp);
    }

    @Override
    public boolean verifyOtp(String email, String otp) {

        OtpVerification otpVerification =
                otpRepository.findTopByEmailOrderByCreatedAtDesc(email)
                        .orElseThrow(() ->
                                new RuntimeException("OTP not found."));

        if (otpVerification.isVerified()) {
            throw new RuntimeException("OTP already verified.");
        }

        if (LocalDateTime.now().isAfter(otpVerification.getExpiryTime())) {
            throw new RuntimeException("OTP has expired.");
        }

        if (!otpVerification.getOtp().equals(otp)) {
            throw new RuntimeException("Invalid OTP.");
        }

        otpVerification.setVerified(true);

        otpRepository.save(otpVerification);

        return true;
    }

    @Override
    public void resendOtp(String email) {

        createOtp(email);

    }

}