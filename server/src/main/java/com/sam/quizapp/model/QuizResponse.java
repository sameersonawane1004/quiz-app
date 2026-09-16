package com.sam.quizapp.model;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class QuizResponse {
    private Integer id;
    private String title;
    private int numQ;
    private String category;
    private String difficultlevel;
}
