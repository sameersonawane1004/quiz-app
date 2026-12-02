package com.sam.quizapp.DAO;

import com.sam.quizapp.model.Quiz;
import com.sam.quizapp.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface QuizDao extends JpaRepository<Quiz,Integer>{
    List<Quiz>findByCreatedBy(User user);

    long countByQuestions_Id(Integer questionId);
}
