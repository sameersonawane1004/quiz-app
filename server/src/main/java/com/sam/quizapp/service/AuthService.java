package com.sam.quizapp.service;

import com.sam.quizapp.DAO.UserDao;
import com.sam.quizapp.dto.LoginRequest;
import com.sam.quizapp.dto.LoginResponse;
import com.sam.quizapp.dto.RegisterRequest;
import com.sam.quizapp.dto.RegisterResponse;
import com.sam.quizapp.model.User;
import com.sam.quizapp.security.JwtService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserDao userDao ;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;
    
    public RegisterResponse register(@Valid RegisterRequest request) {



            // Check email
            if (userDao.existsByEmail(request.getEmail())) {
                throw new RuntimeException("Email already registered");
            }

            // Create user
            User user = new User();

            user.setUsername(request.getUsername());
            user.setEmail(request.getEmail());

            // BCrypt password
            user.setPassword(
                    passwordEncoder.encode(request.getPassword())
            );

            //Set user role
            user.setRole("USER");

            // Save user
            User savedUser = userDao.save(user);

            // Response
            return new RegisterResponse(
                    savedUser.getId(),
                    savedUser.getUsername(),
                    savedUser.getEmail(),
                    "User registered successfully"
            );
        }

    // LOGIN

    public LoginResponse login(LoginRequest request) {

        // 1. Find user by email
        User user = userDao
                .findByEmail(request.getEmail())
                .orElseThrow(() ->
                        new RuntimeException("Invalid email or password")
                );

        // 2. Check password
        boolean passwordMatches =
                passwordEncoder.matches(
                        request.getPassword(),
                        user.getPassword()
                );

        // 3. Password incorrect
        if (!passwordMatches) {
            throw new RuntimeException(
                    "Invalid email or password"
            );
        }

        // 4. Generate JWT access token
        String accessToken =
                jwtService.generateToken(user.getEmail());

        // 5. Return LoginResponse
        return new LoginResponse(
                accessToken,
                user.getUsername(),
                user.getEmail()
        );
    }
}
