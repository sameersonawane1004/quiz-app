package com.sam.quizapp.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.RequiredArgsConstructor;

@Data
@RequiredArgsConstructor
public class SubmitQuizResponse {
    @NotNull(message = "Question id is required")
    private Integer id;

    @NotBlank(message = "Answe is required")
    private String response;
}
