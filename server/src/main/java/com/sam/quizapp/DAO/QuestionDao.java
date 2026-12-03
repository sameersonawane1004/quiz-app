package com.sam.quizapp.DAO;

import com.sam.quizapp.model.Question;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface QuestionDao extends JpaRepository<Question,Integer> {

    List<Question>findByCategoryAndDifficultlevel(String category,String difficultlevel);

    @Query(value = "SELECT * FROM question q where q.category=:category ORDER BY RAND()", nativeQuery = true)
    List<Question> findRandomQuestionsByCategory(String category);


    @Query("SELECT DISTINCT q.category FROM Question q")
    List<String> findDistinctCategories();

    List<Question>findByQuestionTitleContainingIgnoreCase(String keyword);

    boolean existsByQuestionTitleIgnoreCase(String questionTitle);

    Page<Question>findAll(Pageable pageable);
}
