package com.sam.quizapp.controller;

import com.sam.quizapp.dto.LoginRequest;
import com.sam.quizapp.dto.LoginResponse;
import com.sam.quizapp.dto.RegisterRequest;
import com.sam.quizapp.dto.RegisterResponse;
import com.sam.quizapp.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
public class AuthController {

    @Autowired
    AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> register (@Valid @RequestBody RegisterRequest request){

        RegisterResponse response=authService.register(request);
        return new ResponseEntity<>(
                response, HttpStatus.CREATED
        );
    }

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(
            @Valid @RequestBody LoginRequest request) {

        LoginResponse response = authService.login(request);

        return new ResponseEntity<>(
                response,
                HttpStatus.OK
        );
    }
}
