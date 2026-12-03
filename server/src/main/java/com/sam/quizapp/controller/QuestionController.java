
package com.sam.quizapp.controller;

import com.sam.quizapp.model.Question;
import com.sam.quizapp.model.QuestionWrapper;
import com.sam.quizapp.service.QuestionService;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;



@RestController
@RequestMapping("/question")
public class QuestionController {

    @Autowired
    private QuestionService questionService;

    @GetMapping("/allQuestions")
    public ResponseEntity<List<QuestionWrapper>> getAllQuestions() {
        return questionService.getAllQuestions();
    }

    @GetMapping("/allQuestions/paginated")
    public ResponseEntity<Page<QuestionWrapper>> getAllQuestions(
        @RequestParam (defaultValue = "0") int page,
        @RequestParam (defaultValue = "10") int size
    ){
        return questionService.getAllQuestions(page, size);
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<QuestionWrapper>> getQuestionsByCategory(
            @PathVariable String category) {
        return questionService.getQuestionsByCategory(category);
    }

    @PostMapping("/add")
    public ResponseEntity<String> addQuestion(
            @Valid @RequestBody Question question) {
        return questionService.addQuestion(question);
    }

    @PutMapping("/update/{id}")
    public ResponseEntity<String> updateQuestion(
        @PathVariable Integer id,
        @Valid @RequestBody Question question){
            return questionService.updateQuestion(id, question);
        }
    
    @DeleteMapping("/delete/{id}")
    public ResponseEntity<String>deleteQuestion(@PathVariable Integer id){
        return questionService.deleteQuestion(id);
    }

    @GetMapping("/search")
    public ResponseEntity<List<QuestionWrapper>> searchQuestions(@RequestParam String keyword) {
        return questionService.searchQuestions(keyword);
    }
    
    @GetMapping("/categories")
    public ResponseEntity<List<String>> getCategories() {
        return ResponseEntity.ok(questionService.getCategories());
    }

    @GetMapping("/filter")
    public ResponseEntity<List<QuestionWrapper>> filterQuestions(
        @RequestParam String category,
        @RequestParam String difficulty
    ){
        return questionService.filterQuestions(category, difficulty);
    }
}
