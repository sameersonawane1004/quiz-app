package com.sam.quizapp.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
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
    @NotBlank(message = "Question title is required")
    @Size(max = 50, message = "Question title must not exceed 500 characters")
    private String questionTitle;

    @Column(name = "option1", nullable = false, length = 255)
    @NotBlank(message = "Option 1 is required")
    private String option1;

    @Column(name = "option2", nullable = false, length = 255)
    @NotBlank(message = "Option 2 is required")
    private String option2;

    @Column(name = "option3", nullable = false, length = 255)
    @NotBlank(message = "Option 3 is required")
    private String option3;

    @Column(name = "option4", nullable = false, length = 255)
    @NotBlank(message = "Option 4 is required")
    private String option4;

    @Column(name = "right_answer", nullable = false, length = 255)
    @NotBlank(message = "Right answer is required")
    private String rightAnswer;

    @Column(name = "difficulty_level", nullable = false, length = 50)
    @NotBlank(message = "Difficulty level is required")
    private String difficultlevel;

    @Column(name = "category", nullable = false, length = 100)
    @NotBlank(message = "Category is required")
    private String category;
}
