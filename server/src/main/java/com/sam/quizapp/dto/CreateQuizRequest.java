package com.sam.quizapp.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CreateQuizRequest {
    @NotBlank(message = "Title is required")
    @Size(min = 3,max = 50,message = "Title must be between 3 and 50 charcters")
    private String title;

    @NotBlank(message = "is required")
    private String category;

    @NotNull(message = "number of question required")
    @Min(value=1,message = "Must be at least 1")
    private Integer numQ;

    @NotBlank(message = "Is required")
    private String difficultlevel;
}
