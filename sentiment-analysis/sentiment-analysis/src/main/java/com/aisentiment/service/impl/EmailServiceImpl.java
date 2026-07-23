package com.aisentiment.service.impl;

import com.aisentiment.service.email.EmailService;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailServiceImpl implements EmailService {

    private final JavaMailSender mailSender;

    public EmailServiceImpl(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    @Override
    public void sendOtpEmail(String to, String otp) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(to);

        message.setSubject("AI Sentiment Analysis - OTP Verification");

        message.setText(
                "Your OTP is : "
                        + otp
                        + "\n\nThis OTP will expire in 10 minutes."
        );

        mailSender.send(message);

    }

    @Override
    public void sendWelcomeEmail(
            String to,
            String fullName) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(to);

        message.setSubject("Welcome to AI Sentiment Analysis");

        message.setText(
                "Hello "
                        + fullName
                        + ",\n\nYour account has been created successfully."
        );

        mailSender.send(message);

    }

    @Override
    public void sendPasswordChangedEmail(
            String to,
            String fullName) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(to);

        message.setSubject("Password Changed Successfully");

        message.setText(
                "Hello "
                        + fullName
                        + ",\n\nYour password has been changed successfully."
        );

        mailSender.send(message);

    }

}