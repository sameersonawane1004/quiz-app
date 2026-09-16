package com.sam.quizapp.controller;

import com.sam.quizapp.dto.CreateQuizRequest;
import com.sam.quizapp.dto.SubmitQuizResponse;
import com.sam.quizapp.model.*;
import com.sam.quizapp.service.QuizService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/quiz")
public class QuizController {

    @Autowired
    QuizService quizService;


    @GetMapping("/all")
    public ResponseEntity<List<QuizResponse>>getAllQuiz(){
        return quizService.getAllQuiz();
    }

    @PostMapping("/create")
    public ResponseEntity<String> createQuiz(@Valid @RequestBody CreateQuizRequest createQuizRequest, Authentication authentication){

        String email=authentication.getName();
        System.out.println("email= "+email);
        return quizService.createQuiz(createQuizRequest.getCategory(),
                createQuizRequest.getNumQ(),
                createQuizRequest.getTitle(),
                createQuizRequest.getDifficultlevel(),
                email);
    }

    @GetMapping("/get/{id}")
    public ResponseEntity<List<QuestionWrapper>> getQuizQuestions(@PathVariable Integer id){
        return quizService.getQuizQuestions(id);
    }

    @PostMapping("/submit/{id}")
    public ResponseEntity<Integer> submitQuiz(@PathVariable Integer id,@Valid @RequestBody List<SubmitQuizResponse> responses){
        return quizService.calculateResult(id,responses);
    }

    @GetMapping("/user-quizess")
    public ResponseEntity<List<QuizResponse>> getMyQuizzes(
            Authentication authentication){
        String email= authentication.getName();
        return quizService.getMyQuizzes(email);
    }
}
