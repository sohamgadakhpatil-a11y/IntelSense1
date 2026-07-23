package com.aisentiment.service.impl;

import com.aisentiment.constants.RoleType;
import com.aisentiment.dto.request.*;
import com.aisentiment.dto.response.AuthResponse;
import com.aisentiment.dto.response.UserResponse;
import com.aisentiment.entity.Role;
import com.aisentiment.entity.User;
import com.aisentiment.jwt.JwtTokenProvider;
import com.aisentiment.repository.RoleRepository;
import com.aisentiment.repository.UserRepository;
import com.aisentiment.service.auth.AuthService;
import com.aisentiment.service.email.EmailService;
import com.aisentiment.service.otp.OtpService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider jwtTokenProvider;
    private final EmailService emailService;
    private final OtpService otpService;

    public AuthServiceImpl(
            UserRepository userRepository,
            RoleRepository roleRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtTokenProvider jwtTokenProvider,
            EmailService emailService,
            OtpService otpService) {

        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtTokenProvider = jwtTokenProvider;
        this.emailService = emailService;
        this.otpService = otpService;
    }

    @Override
    public AuthResponse register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists.");
        }

        if (userRepository.existsByPhoneNumber(request.getPhoneNumber())) {
            throw new RuntimeException("Phone number already exists.");
        }

        Role role = roleRepository.findByRoleName(RoleType.USER)
                .orElseThrow(() ->
                        new RuntimeException("Default USER role not found."));

        User user = new User();

        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPhoneNumber(request.getPhoneNumber());

        user.setPassword(
                passwordEncoder.encode(request.getPassword())
        );

        user.setRole(role);

        User savedUser = userRepository.save(user);

        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                request.getEmail(),
                                request.getPassword()
                        )
                );

        String accessToken =
                jwtTokenProvider.generateToken(authentication);

        UserResponse userResponse = convertToUserResponse(savedUser);

        AuthResponse response = new AuthResponse();

        response.setAccessToken(accessToken);
        response.setRefreshToken(null);
        response.setUser(userResponse);

        return response;
    }

    @Override
    public AuthResponse login(LoginRequest request) {

        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                request.getEmail(),
                                request.getPassword()
                        )
                );

        String accessToken =
                jwtTokenProvider.generateToken(authentication);

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("User not found."));

        UserResponse userResponse =
                convertToUserResponse(user);

        AuthResponse response = new AuthResponse();

        response.setAccessToken(accessToken);
        response.setRefreshToken(null);
        response.setUser(userResponse);

        return response;
    }

    @Override
    public AuthResponse refreshToken(RefreshTokenRequest request) {

        if (!jwtTokenProvider.validateToken(request.getRefreshToken())) {
            throw new RuntimeException("Invalid refresh token.");
        }

        String email = jwtTokenProvider.getUsernameFromToken(
                request.getRefreshToken()
        );

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found."));

        Authentication authentication =
                new UsernamePasswordAuthenticationToken(
                        email,
                        null,
                        null
                );

        String accessToken =
                jwtTokenProvider.generateToken(authentication);

        AuthResponse response = new AuthResponse();

        response.setAccessToken(accessToken);

        response.setRefreshToken(request.getRefreshToken());

        response.setUser(convertToUserResponse(user));

        return response;
    }

    @Override
    public UserResponse getCurrentUser(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found."));

        return convertToUserResponse(user);
    }

    @Override
    public void logout() {

        /*
         * JWT is stateless.
         *
         * Logout is handled on the client side by
         * deleting the access token.
         *
         * Future enhancement:
         * Store JWT in Redis/Database blacklist.
         */

    }

    @Override
    public void forgotPassword(ForgotPasswordRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("User not found."));

        otpService.createOtp(user.getEmail());

    }

    @Override
    public void verifyOtp(VerifyOtpRequest request) {

        boolean verified = otpService.verifyOtp(
                request.getEmail(),
                request.getOtp()
        );

        if (!verified) {
            throw new RuntimeException("OTP verification failed.");
        }

    }

    @Override
    public void resendOtp(ResendOtpRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("User not found."));

        otpService.resendOtp(user.getEmail());

    }

    @Override
    public void resetPassword(ResetPasswordRequest request) {

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("User not found."));

        boolean verified = otpService.verifyOtp(
                request.getEmail(),
                request.getOtp()
        );

        if (!verified) {
            throw new RuntimeException("OTP verification failed.");
        }

        user.setPassword(
                passwordEncoder.encode(request.getNewPassword())
        );

        userRepository.save(user);

        emailService.sendPasswordChangedEmail(
                user.getEmail(),
                user.getFullName()
        );

    }

    @Override
    public void changePassword(String email, ChangePasswordRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found."));

        if (!passwordEncoder.matches(
                request.getCurrentPassword(),
                user.getPassword())) {

            throw new RuntimeException("Old password is incorrect.");
        }

        user.setPassword(
                passwordEncoder.encode(request.getNewPassword())
        );

        userRepository.save(user);

        emailService.sendPasswordChangedEmail(
                user.getEmail(),
                user.getFullName()
        );

    }

    private UserResponse convertToUserResponse(User user) {

        UserResponse response = new UserResponse();

        response.setId(user.getId());
        response.setFullName(user.getFullName());
        response.setEmail(user.getEmail());
        response.setPhoneNumber(user.getPhoneNumber());
        response.setRole(user.getRole().getRoleName().name());
        response.setStatus(user.getStatus().name());

        return response;
    }
}