
package com.sam.quizapp.service;

import com.sam.quizapp.DAO.QuestionDao;
import com.sam.quizapp.model.Question;
import com.sam.quizapp.model.QuestionWrapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class QuestionService {

    @Autowired
    QuestionDao questionDao;

    public ResponseEntity<List<QuestionWrapper>> getAllQuestions() {
        try {
            List<Question> questions = questionDao.findAll();
            List<QuestionWrapper> questionWrappers = new ArrayList<>();

            for (Question question : questions) {
                QuestionWrapper wrapper = new QuestionWrapper(
                        question.getId(),
                        question.getQuestionTitle(),
                        question.getOption1(),
                        question.getOption2(),
                        question.getOption3(),
                        question.getOption4()
                );

                questionWrappers.add(wrapper);
            }

            return new ResponseEntity<>(questionWrappers, HttpStatus.OK);

        } catch (Exception e) {
            e.printStackTrace();
            return new ResponseEntity<>(new ArrayList<>(), HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    public ResponseEntity<List<QuestionWrapper>> getQuestionsByCategory(String category) {
        try {
            List<Question>questions=questionDao.findRandomQuestionsByCategory(category);

            List<QuestionWrapper>questionWrappers=new ArrayList<>();

            for(Question question:questions){
                QuestionWrapper wrapper=new QuestionWrapper(
                    question.getId(),
                    question.getQuestionTitle(),
                    question.getOption1(),
                    question.getOption2(),
                    question.getOption3(),
                    question.getOption4()
                );
                questionWrappers.add(wrapper);
            }

            return new ResponseEntity<>(questionWrappers,HttpStatus.OK);
        } catch(Exception e){
            e.printStackTrace();
            return new ResponseEntity<>(
                new ArrayList<>(),
                HttpStatus.INTERNAL_SERVER_ERROR
            );
        } 
    }

    public ResponseEntity<String> addQuestion(Question question) {
        try {
            questionDao.save(question);
            return new ResponseEntity<>("Success", HttpStatus.CREATED);
        } catch (Exception e) {
            e.printStackTrace();
            return new ResponseEntity<>("Failed to add question", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    public List<String> getCategories() {
        return questionDao.findDistinctCategories();
    }
}
