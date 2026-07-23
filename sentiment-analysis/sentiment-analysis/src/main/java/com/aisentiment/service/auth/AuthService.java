package com.aisentiment.service.auth;

import com.aisentiment.dto.request.ChangePasswordRequest;
import com.aisentiment.dto.request.ForgotPasswordRequest;
import com.aisentiment.dto.request.LoginRequest;
import com.aisentiment.dto.request.RefreshTokenRequest;
import com.aisentiment.dto.request.RegisterRequest;
import com.aisentiment.dto.request.ResetPasswordRequest;
import com.aisentiment.dto.request.ResendOtpRequest;
import com.aisentiment.dto.request.VerifyOtpRequest;
import com.aisentiment.dto.response.AuthResponse;
import com.aisentiment.dto.response.UserResponse;

public interface AuthService {

    /**
     * Register New User
     */
    AuthResponse register(RegisterRequest request);

    /**
     * Login User
     */
    AuthResponse login(LoginRequest request);

    /**
     * Refresh JWT Token
     */
    AuthResponse refreshToken(RefreshTokenRequest request);

    /**
     * Forgot Password
     */
    void forgotPassword(ForgotPasswordRequest request);

    /**
     * Verify OTP
     */
    void verifyOtp(VerifyOtpRequest request);

    /**
     * Reset Password
     */
    void resetPassword(ResetPasswordRequest request);

    /**
     * Change Password
     */
    void changePassword(
            String email,
            ChangePasswordRequest request
    );

    /**
     * Logged-in User
     */
    UserResponse getCurrentUser(String email);

    /**
     * Logout User
     */
    void logout();

    /**
     * Resend OTP
     */
    void resendOtp(ResendOtpRequest request);
}