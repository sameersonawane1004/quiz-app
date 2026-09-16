package com.sam.quizapp.model;

import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "question")
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Integer id;

    @Column(name = "question_title", nullable = false, length = 500)
    private String questionTitle;

    @Column(name = "option1", nullable = false, length = 255)
    private String option1;

    @Column(name = "option2", nullable = false, length = 255)
    private String option2;

    @Column(name = "option3", nullable = false, length = 255)
    private String option3;

    @Column(name = "option4", nullable = false, length = 255)
    private String option4;

    @Column(name = "right_answer", nullable = false, length = 255)
    private String rightAnswer;

    @Column(name = "difficulty_level", nullable = false, length = 50)
    private String difficultlevel;

    @Column(name = "category", nullable = false, length = 100)
    private String category;
}
