
package com.sam.quizapp.service;

import com.sam.quizapp.DAO.QuestionDao;
import com.sam.quizapp.DAO.QuizDao;
import com.sam.quizapp.model.Question;
import com.sam.quizapp.model.QuestionWrapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class QuestionService {

    @Autowired
    QuestionDao questionDao;

    @Autowired
    QuizDao quizDao;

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
                        question.getOption4());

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
            List<Question> questions = questionDao.findRandomQuestionsByCategory(category);

            List<QuestionWrapper> questionWrappers = new ArrayList<>();

            for (Question question : questions) {
                QuestionWrapper wrapper = new QuestionWrapper(
                        question.getId(),
                        question.getQuestionTitle(),
                        question.getOption1(),
                        question.getOption2(),
                        question.getOption3(),
                        question.getOption4());
                questionWrappers.add(wrapper);
            }

            return new ResponseEntity<>(questionWrappers, HttpStatus.OK);
        } catch (Exception e) {
            e.printStackTrace();
            return new ResponseEntity<>(
                    new ArrayList<>(),
                    HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    public ResponseEntity<String> addQuestion(Question question) {
        try {

            boolean exists = questionDao.existsByQuestionTitleIgnoreCase(
                    question.getQuestionTitle());

            if (exists) {
                return new ResponseEntity<>("Question already exists", HttpStatus.CONFLICT);
            }
            questionDao.save(question);
            return new ResponseEntity<>("Question added successfully", HttpStatus.CREATED);
        } catch (Exception e) {
            e.printStackTrace();
            return new ResponseEntity<>("Failed to add question", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    public ResponseEntity<String> updateQuestion(Integer id, Question updateQuestion) {
        try {
            Question existingQuestion = questionDao.findById(id).orElse(null);

            if (existingQuestion == null) {
                return new ResponseEntity<>("Question not found", HttpStatus.NOT_FOUND);
            }

            existingQuestion.setQuestionTitle(updateQuestion.getQuestionTitle());
            existingQuestion.setOption1(updateQuestion.getOption1());
            existingQuestion.setOption2(updateQuestion.getOption2());
            existingQuestion.setOption3(updateQuestion.getOption3());
            existingQuestion.setOption4(updateQuestion.getOption4());
            existingQuestion.setRightAnswer(updateQuestion.getRightAnswer());
            existingQuestion.setDifficultlevel(updateQuestion.getDifficultlevel());
            existingQuestion.setCategory(updateQuestion.getCategory());

            questionDao.save(existingQuestion);

            return new ResponseEntity<>("Question updated successfully", HttpStatus.OK);
        } catch (Exception e) {
            e.printStackTrace();
            return new ResponseEntity<>("Question Not Updated..!", HttpStatus.INTERNAL_SERVER_ERROR);

        }
    }

    public ResponseEntity<String> deleteQuestion(Integer id) {
        try {
            if (!questionDao.existsById(id)) {
                return new ResponseEntity<>("Question not found", HttpStatus.NOT_FOUND);
            }
            long count = quizDao.countByQuestions_Id(id);

            if (count > 0) {
                return new ResponseEntity<>("Cannot delete question because it is used in a quiz", HttpStatus.CONFLICT);
            }

            questionDao.deleteById(id);

            return new ResponseEntity<>("Question deleted successfully", HttpStatus.OK);
        } catch (Exception e) {
            e.printStackTrace();

            return new ResponseEntity<>("Failed to delete question", HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    public ResponseEntity<List<QuestionWrapper>> searchQuestions(String keyword) {
        try {
            List<Question> questions = questionDao.findByQuestionTitleContainingIgnoreCase(keyword);
            List<QuestionWrapper> questionWrappers = new ArrayList<>();

            for (Question question : questions) {
                QuestionWrapper wrapper = new QuestionWrapper(
                        question.getId(),
                        question.getQuestionTitle(),
                        question.getOption1(),
                        question.getOption2(),
                        question.getOption3(),
                        question.getOption4());

                questionWrappers.add(wrapper);
            }

            return new ResponseEntity<>(questionWrappers, HttpStatus.OK);
        } catch (Exception e) {
            e.printStackTrace();

            return new ResponseEntity<>(
                    new ArrayList<>(),
                    HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    public List<String> getCategories() {
        return questionDao.findDistinctCategories();
    }

    public ResponseEntity<List<QuestionWrapper>> filterQuestions(
            String category, String difficulty) {
        List<Question> questions = questionDao.findByCategoryAndDifficultlevel(category, difficulty);

        List<QuestionWrapper> questionWrappers = new ArrayList<>();

        for (Question question : questions) {
            QuestionWrapper wrapper = new QuestionWrapper(
                    question.getId(),
                    question.getQuestionTitle(),
                    question.getOption1(),
                    question.getOption2(),
                    question.getOption3(),
                    question.getOption4());

            questionWrappers.add(wrapper);
        }

        return new ResponseEntity<>(questionWrappers, HttpStatus.OK);
    }

    public ResponseEntity<Page<QuestionWrapper>> getAllQuestions(int page, int size) {

        if (page < 0) {
            throw new IllegalArgumentException("Page number cannot be negative");
        }

        if (size <= 0 || size > 100) {
            throw new IllegalArgumentException("Page size must be between 1 and 100");
        }
        Pageable pageable = PageRequest.of(page, size);

        Page<Question> questions = questionDao.findAll(pageable);

        Page<QuestionWrapper> questionWrappers = questions.map(question -> new QuestionWrapper(
                question.getId(),
                question.getQuestionTitle(),
                question.getOption1(),
                question.getOption2(),
                question.getOption3(),
                question.getOption4()));
        return new ResponseEntity<>(
                questionWrappers,
                HttpStatus.OK);
    }
}