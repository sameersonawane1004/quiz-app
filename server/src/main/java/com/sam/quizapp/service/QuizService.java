package com.sam.quizapp.service;

import com.sam.quizapp.DAO.QuestionDao;
import com.sam.quizapp.DAO.QuizDao;
import com.sam.quizapp.DAO.UserDao;
import com.sam.quizapp.dto.SubmitQuizResponse;
import com.sam.quizapp.exception.InvalidAnswerException;
import com.sam.quizapp.exception.InvalidQuestionException;
import com.sam.quizapp.exception.NotEnoughQuestionsException;
import com.sam.quizapp.exception.QuizNotFoundException;
import com.sam.quizapp.model.*;
import org.jspecify.annotations.NonNull;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class QuizService {

        @Autowired
        private QuizDao quizDao;

        @Autowired
        private QuestionDao questionDao;
        @Autowired
        private UserDao userDao;

        @Transactional
        public ResponseEntity<String> createQuiz(String category, int numQ, String title, String difficultlevel,
                        String email) {
                List<Question> questions = questionDao.findByCategoryAndDifficultlevel(category, difficultlevel);

                // Step 2: Remove exact duplicate questions
                Set<String> questionText = new HashSet<>();

                List<Question> uniqueQuestions = questions.stream()
                                .filter(question -> questionText.add(
                                                question.getQuestionTitle()
                                                                .trim()
                                                                .toLowerCase()))
                                .collect(Collectors.toList());

                // find logged-in user
                User user = userDao.findByEmail(email)
                                .orElseThrow(() -> new RuntimeException("user not found"));

                if (uniqueQuestions.size() < numQ) {

                        throw new NotEnoughQuestionsException(
                                        "Only " + uniqueQuestions.size()
                                                        + " questions available for category "
                                                        + category + "- "
                                                        + difficultlevel);
                } else {
                        // suffle
                        Collections.shuffle(uniqueQuestions);
                        // selecet required que
                        List<Question> selectedQue = uniqueQuestions.subList(0, numQ);
                        Quiz quiz = new Quiz();
                        quiz.setTitle(title);
                        quiz.setQuestions(selectedQue);

                        quiz.setCreatedBy(user);
                        quizDao.save(quiz);
                }

                return new ResponseEntity<>("Success", HttpStatus.CREATED);
        }

        @Transactional(readOnly = true)
        public ResponseEntity<List<QuestionWrapper>> getQuizQuestions(Integer id, String email) {
                Quiz quiz = quizDao.findById(id).orElseThrow(() -> new QuizNotFoundException(
                                "Quiz not found with id: " + id));
                // check quiz ownership
                if (!quiz.getCreatedBy().getEmail().equals(email)) {
                        throw new org.springframework.security.access.AccessDeniedException(
                                        "You are not allowed to access this quiz");
                }

                List<QuestionWrapper> questionsForUser = new ArrayList<>();

                for (Question q : quiz.getQuestions()) {
                        QuestionWrapper qw = new QuestionWrapper(q.getId(), q.getQuestionTitle(), q.getOption1(),
                                        q.getOption2(), q.getOption3(), q.getOption4());
                        questionsForUser.add(qw);
                }

                return new ResponseEntity<>(questionsForUser, HttpStatus.OK);
        }

        @Transactional(readOnly = true)
        public ResponseEntity<Integer> calculateResult(
                        Integer id,
                        @NonNull List<SubmitQuizResponse> responses,
                        String email) {

                // 1. Find the quiz
                Quiz quiz = quizDao.findById(id)
                                .orElseThrow(() -> new QuizNotFoundException(
                                                "Quiz not found with id: " + id));
                if (!quiz.getCreatedBy().getEmail().equals(email)) {
                        throw new org.springframework.security.access.AccessDeniedException(
                                        "You are not allowed to access this quiz");
                }

                // 2. Get questions belonging to this quiz
                List<Question> questions = quiz.getQuestions();

                // Validate number of answers
                if (responses.size() != questions.size()) {
                        throw new InvalidAnswerException(
                                        "Please answer all questions before submitting");
                }

                // 3. Create a set of valid question IDs
                Set<Integer> validQuestionIds = questions
                                .stream()
                                .map(Question::getId)
                                .collect(Collectors.toSet());

                // 4. Validate submitted question IDs
                for (SubmitQuizResponse response : responses) {

                        if (!validQuestionIds.contains(response.getId())) {

                                throw new InvalidQuestionException(
                                                "Question with id "
                                                                + response.getId()
                                                                + " does not belong to this quiz");
                        }
                }

                Set<Integer> submittedQuestionIds = responses.stream()
                                .map(SubmitQuizResponse::getId)
                                .collect(Collectors.toSet());

                if (submittedQuestionIds.size() != responses.size()) {
                        throw new InvalidQuestionException(
                                        "Duplicate question IDs are not allowed");
                }
                // 5. Calculate score
                int right = 0;

                for (SubmitQuizResponse response : responses) {

                        Question question = questions
                                        .stream()
                                        .filter(q -> q.getId().equals(response.getId()))
                                        .findFirst()
                                        .orElseThrow(() -> new InvalidQuestionException(
                                                        "Question not found"));

                        if (response.getResponse()
                                        .equals(question.getRightAnswer())) {

                                right++;
                        }
                }

                return new ResponseEntity<>(right, HttpStatus.OK);
        }

        @Transactional(readOnly = true)
        public ResponseEntity<List<QuizResponse>> getAllQuiz() {

                List<Quiz> quizzes = quizDao.findAll();
                List<QuizResponse> responses = new ArrayList<>();

                for (Quiz quiz : quizzes) {
                        int numQ = quiz.getQuestions().size();

                        String category = "";
                        String dificultlevel = "";
                        if (!quiz.getQuestions().isEmpty()) {
                                category = quiz.getQuestions().get(0).getCategory();
                                dificultlevel = quiz.getQuestions().get(0).getDifficultlevel();
                        }

                        QuizResponse quizResponse = new QuizResponse(quiz.getId(), quiz.getTitle(), numQ, category,
                                        dificultlevel);

                        responses.add(quizResponse);
                }
                return new ResponseEntity<>(responses, HttpStatus.OK);

        }

        @Transactional(readOnly = true)
        public ResponseEntity<List<QuizResponse>> getMyQuizzes(String email) {

                // Find logged-in user
                User user = userDao
                                .findByEmail(email)
                                .orElseThrow(() -> new RuntimeException("User not found"));

                // Find only this user's quizzes
                List<Quiz> quizzes = quizDao.findByCreatedBy(user);

                List<QuizResponse> response = new ArrayList<>();

                for (Quiz quiz : quizzes) {

                        int numQ = quiz.getQuestions().size();

                        String category = null;
                        String difficultlevel = null;

                        if (!quiz.getQuestions().isEmpty()) {

                                Question question = quiz.getQuestions().get(0);

                                category = question.getCategory();
                                difficultlevel = question.getDifficultlevel();
                        }

                        QuizResponse quizResponse = new QuizResponse(
                                        quiz.getId(),
                                        quiz.getTitle(),
                                        numQ,
                                        category,
                                        difficultlevel);

                        response.add(quizResponse);
                }

                return new ResponseEntity<>(
                                response,
                                HttpStatus.OK);
        }
}
